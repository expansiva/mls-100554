/// <mls fileReference="_100554_/l2/serviceUser.ts" enhancement="_100554_/l2/enhancementLit" />

import { html, svg, TemplateResult } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { customElement, property, state } from 'lit/decorators.js';
import { ServiceBase, IService, IToolbarContent, IServiceMenu } from '/_102027_/l2/serviceBase.js';
import { loadPluginProject } from '/_102027_/l2/libCommom.js';
import { convertFileNameToTag } from '/_102027_/l2/utils.js';

/// **collab_i18n_start**
const message_pt = {
    installPlugin: 'Explore e adicione novos plug-ins',
    title: 'Configurações',
    guest: 'Visitante',
    guestHint: 'Entre para salvar suas preferências',
    signIn: 'Entrar',
    account: 'Conta',
    connectedWith: 'Conectado com',
    noPlugins: 'Nenhum plugin de configuração encontrado',
    category_Profile: 'Perfil',
    category_System: 'Sistema',
}

const message_en = {
    installPlugin: 'Explore and add new plugins',
    title: 'Settings',
    guest: 'Guest',
    guestHint: 'Sign in to keep your preferences',
    signIn: 'Sign in',
    account: 'Account',
    connectedWith: 'Connected with',
    noPlugins: 'No settings plugins found',
    category_Profile: 'Profile',
    category_System: 'System',
}

type MessageType = typeof message_en;

const messages: { [key: string]: MessageType } = {
    'en': message_en,
    'pt': message_pt
}
/// **collab_i18n_end**

/** Event a settings plugin fires on window after changing a value shown in this panel. */
export const USER_SETTINGS_CHANGED_EVENT = 'collab-user-settings-changed';

const LOGIN_WIDGET = '_100554_pluginCollabLogin';

/**
 * Optional extras a settings plugin may export on pluginData:
 * getTitle — localized row title (falls back to title);
 * getSummary — current value shown under the title (e.g. "Português (Brasil)").
 */
type UserSettingsPluginData = mls.plugin.IPluginData & {
    getTitle?: () => string | undefined;
    getSummary?: () => string | undefined;
};

interface IUserSettingsRow {
    widget: string;
    category: string;
    data?: UserSettingsPluginData;
}

const PROVIDER_LABELS: Record<string, string> = { google: 'Google', github: 'GitHub', gitlab: 'GitLab' };

@customElement('service-user-100554')
export class ServiceUser100554 extends ServiceBase {

    private msg: MessageType = messages['en'];

    @state() private rows: IUserSettingsRow[] = [];

    @state() private activeWidget = '';

    @property() activeTab: IScenery = 'Settings';

    @property() plugin: string = '';

    public details: IService = {
        icon: '&#xf4fe',
        state: 'foreground',
        position: 'right',
        tooltip: 'User',
        visible: true,
        widget: '_100554_serviceUser',
        level: [0]
    }

    public onClickMain(op: string) {
        if (this.menu.setMode) this.menu.setMode('initial');
    }

    public onClickTabs(op: number): void {
        this.activeTab = EScenery[op] as IScenery;
    }

    public menu: IServiceMenu = {
        title: '',
        main: {},
        tabs: {
            group: 'Mode',
            type: 'full',
            selected: 0,
            options: [
                { text: 'Settings', icon: 'f013' },
            ]
        },
        tools: {},
        onClickMain: this.onClickMain.bind(this),
        onClickTabs: this.onClickTabs.bind(this),

    }

    onServiceClick(visible: boolean, reinit: boolean, el: IToolbarContent | null) {

    }

    private readonly onSettingsChanged = () => this.requestUpdate();

    connectedCallback() {
        super.connectedCallback();
        window.addEventListener(USER_SETTINGS_CHANGED_EVENT, this.onSettingsChanged);
    }

    disconnectedCallback() {
        window.removeEventListener(USER_SETTINGS_CHANGED_EVENT, this.onSettingsChanged);
        super.disconnectedCallback();
    }

    async updated(changedP: any) {
        super.updated(changedP);
        if (this.plugin !== '' && this.rows.length > 0 && this.visible === 'true') {
            const requested = this.plugin;
            this.plugin = '';
            const row = this.findRow(requested);
            if (row) this.openPlugin(row.widget);
        }
    }

    /**
     * Finds the row for a requested plugin. Callers may still use old ids such as
     * '_100554_pluginSystemLanguage' for '_100555_/l2/pluginSystem/pluginSystemLanguage',
     * so after the exact id the short name decides. Unknown plugins are ignored.
     */
    private findRow(requested: string): IUserSettingsRow | undefined {
        const exact = this.rows.find((row) => row.widget === requested);
        if (exact) return exact;
        const shortName = (widget: string) => widget.split('/').pop()!.replace(/^_\d+_/u, '');
        const wanted = shortName(requested);
        return this.rows.find((row) => shortName(row.widget) === wanted);
    }

    async firstUpdated() {
        await this.setMyData();
    }

    render() {
        const lang = this.getMessageKey(messages);
        this.msg = messages[lang];
        return html`
            ${this.renderContent()}
        `;
    }

    private renderContent() {
        switch (this.activeTab) {
            case 'Settings':
                return this.renderSettings();
            default:
                return html``;
        }
    }

    private renderSettings(): TemplateResult {
        const login = this.rows.find((row) => row.widget === LOGIN_WIDGET);
        const others = this.rows.filter((row) => row !== login);
        const categories = [...new Set(others.map((row) => row.category))];

        return html`
            <div class="su">
                <div class="su-top">${this.iconGear()}<span>${this.msg.title}</span></div>
                ${login ? this.renderProfile(login) : html``}
                ${categories.map((category) => html`
                    <div class="su-group">
                        <div class="su-group-title">${this.categoryLabel(category)}</div>
                        ${repeat(others.filter((row) => row.category === category), (row) => row.widget, (row) => this.renderRow(row))}
                    </div>
                `)}
                ${this.rows.length === 0 ? html`<div class="su-empty">${this.msg.noPlugins}</div>` : html``}
            </div>
        `;
    }

    private renderProfile(row: IUserSettingsRow): TemplateResult {
        const email = this.loggedEmail();
        const providers = this.connectedProviders();
        const active = this.activeWidget === row.widget;
        return html`
            <div class="su-profile ${active ? 'active' : ''}">
                <div class="su-avatar ${email ? 'on' : ''}">${email ? email.charAt(0).toUpperCase() : this.iconUser()}</div>
                <div class="su-who">
                    <div class="su-name" title=${email || this.msg.guest}>${email || this.msg.guest}</div>
                    <div class="su-sub">${email
                        ? (providers.length ? `${this.msg.connectedWith} ${providers.join(' · ')}` : '')
                        : this.msg.guestHint}</div>
                </div>
                <button class="su-btn ${email ? '' : 'primary'}" @click=${() => this.openPlugin(row.widget)}>
                    ${email ? this.msg.account : this.msg.signIn}
                </button>
            </div>
        `;
    }

    private renderRow(row: IUserSettingsRow): TemplateResult {
        const title = this.rowTitle(row);
        const summary = this.rowSummary(row);
        const active = this.activeWidget === row.widget;
        return html`
            <button class="su-row ${active ? 'active' : ''}" aria-current=${active ? 'true' : 'false'} @click=${() => this.openPlugin(row.widget)}>
                <span class="su-ico">${row.data?.getSvg ? row.data.getSvg() : html``}</span>
                <span class="su-txt">
                    <span class="su-row-title">${title}</span>
                    ${summary ? html`<span class="su-row-value">${summary}</span>` : html``}
                </span>
                <span class="su-chev">${this.iconChevron()}</span>
            </button>
        `;
    }

    private rowTitle(row: IUserSettingsRow): string {
        try {
            const title = row.data?.getTitle?.();
            if (title) return title;
        } catch {
            // A broken getTitle must not hide the row.
        }
        return row.data?.title || row.widget.split('/').pop() || row.widget;
    }

    private rowSummary(row: IUserSettingsRow): string {
        try {
            return row.data?.getSummary?.() || '';
        } catch {
            return '';
        }
    }

    private categoryLabel(category: string): string {
        const key = `category_${category}` as keyof MessageType;
        return this.msg[key] || category;
    }

    private loggedEmail(): string {
        try {
            const user = mls.api.common.getCookie('loginUser');
            return user && user !== 'anonymous' ? decodeURIComponent(user) : '';
        } catch {
            return '';
        }
    }

    private connectedProviders(): string[] {
        const list = (mls.l0?.providersConnected ?? []) as string[];
        return list.map((provider) => PROVIDER_LABELS[provider] ?? provider);
    }

    /** Opens the plugin in the main area, the same way collab-panel-item-100554 does in tag mode. */
    private openPlugin(widget: string) {
        this.activeWidget = widget;
        mls.actual[0].setFullName(widget);
        const options = {
            shortName: mls.actual[0].path,
            project: mls.actual[0].project,
            htmlText: '',
        };
        const infoPathWidget = mls.actual[0].setFullName(widget).getStorFileBase();
        const tag = convertFileNameToTag(infoPathWidget);
        options.htmlText = `<${tag}></${tag}>`;
        mls.events.fire(
            mls.actualLevel as any,
            'PluginDetails' as any,
            JSON.stringify(options),
            0
        );
    }

    private async setMyData() {
        const prj = mls.actualProject;
        if (!prj) return;
        const array = await loadPluginProject(prj, 'l5UserSettings', false);
        const rows: IUserSettingsRow[] = await Promise.all(array.map(async (item: any) => ({
            widget: item.widget as string,
            category: item.category as string,
            data: await this.loadPluginData(item.widget as string),
        })));
        this.rows = rows;
    }

    private async loadPluginData(widget: string): Promise<UserSettingsPluginData | undefined> {
        try {
            const file = mls.actual[0].setFullName(widget).getStorFileBase();
            const module = await import('/' + `_${file.project}_/l2/${file.folder ? file.folder + '/' : ''}${file.shortName}`);
            return module.pluginData as UserSettingsPluginData;
        } catch (error) {
            console.error('[serviceUser] could not load plugin', widget, error);
            return undefined;
        }
    }

    private iconGear(): TemplateResult {
        return html`${svg`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>`}`;
    }

    private iconUser(): TemplateResult {
        return html`${svg`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>`}`;
    }

    private iconChevron(): TemplateResult {
        return html`${svg`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`}`;
    }

}


enum EScenery {
    'Settings' = 0
}

type IScenery = 'Settings'
