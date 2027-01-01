import type { Lang } from '../i18n';

/**
 * openliri.com 云端统一入口（静态链接的唯一事实源）。
 * 仅做客户端跳转，不在此站点处理登录、token 或租户数据。
 */
export const CLOUD_LINKS = {
  auth: 'https://auth.openliri.com',
  console: 'https://app.openliri.com',
} as const;

export interface CloudLabels {
  nav: string;
  docs: string;
  docsDesc: string;
  auth: string;
  console: string;
}

/** 导航/页脚/文档页入口文案；云端页面正文目前提供中英两版，其余语言回退英文 */
export const cloudLabels: Record<Lang, CloudLabels> = {
  zh: {
    nav: '云端服务',
    docs: '云端服务文档',
    docsDesc: 'Liri 本机单用户与 openliri.com 云端多租户的统一认证、云控制台与数据边界说明。',
    auth: '统一认证登录',
    console: '打开云控制台',
  },
  en: {
    nav: 'Cloud',
    docs: 'Cloud services docs',
    docsDesc: 'How Liri local single-user mode works with openliri.com cloud multi-tenancy, unified sign-in and the cloud console.',
    auth: 'Unified sign-in',
    console: 'Open cloud console',
  },
  ja: {
    nav: 'クラウド',
    docs: 'クラウドサービス文書',
    docsDesc: 'Liri のローカル単一ユーザーと openliri.com クラウドの統合認証・管理コンソール・データ境界について。',
    auth: '統合ログイン',
    console: 'クラウドコンソールを開く',
  },
  ko: {
    nav: '클라우드',
    docs: '클라우드 서비스 문서',
    docsDesc: 'Liri 로컬 단일 사용자와 openliri.com 클라우드 멀티테넌시, 통합 로그인, 클라우드 콘솔 및 데이터 경계 안내.',
    auth: '통합 로그인',
    console: '클라우드 콘솔 열기',
  },
  es: {
    nav: 'Nube',
    docs: 'Documentación de servicios en la nube',
    docsDesc: 'Cómo funciona Liri local de un solo usuario con el multiusuario en la nube de openliri.com, el inicio de sesión unificado y la consola en la nube.',
    auth: 'Inicio de sesión unificado',
    console: 'Abrir consola en la nube',
  },
  pt: {
    nav: 'Nuvem',
    docs: 'Documentação de serviços na nuvem',
    docsDesc: 'Como o Liri local de usuário único funciona com o multiusuário na nuvem da openliri.com, login unificado e console na nuvem.',
    auth: 'Login unificado',
    console: 'Abrir console na nuvem',
  },
  fr: {
    nav: 'Cloud',
    docs: 'Documentation des services cloud',
    docsDesc: 'Comment Liri local mono-utilisateur s’articule avec le multi-locataire cloud d’openliri.com, la connexion unifiée et la console cloud.',
    auth: 'Connexion unifiée',
    console: 'Ouvrir la console cloud',
  },
  de: {
    nav: 'Cloud',
    docs: 'Cloud-Service-Dokumentation',
    docsDesc: 'Wie Liri als lokale Einzelbenutzer-App mit dem Cloud-Mandantenbetrieb von openliri.com, einheitlicher Anmeldung und Cloud-Konsole zusammenspielt.',
    auth: 'Einheitliche Anmeldung',
    console: 'Cloud-Konsole öffnen',
  },
  ru: {
    nav: 'Облако',
    docs: 'Документация облачных сервисов',
    docsDesc: 'Как локальный Liri для одного пользователя работает с облачной мультиарендностью openliri.com, единым входом и облачной консолью.',
    auth: 'Единый вход',
    console: 'Открыть облачную консоль',
  },
  it: {
    nav: 'Cloud',
    docs: 'Documentazione servizi cloud',
    docsDesc: 'Come Liri locale a utente singolo si integra con multi-tenancy cloud di openliri.com, accesso unificato e console cloud.',
    auth: 'Accesso unificato',
    console: 'Apri console cloud',
  },
  ar: {
    nav: 'السحابة',
    docs: 'وثائق خدمات السحابة',
    docsDesc: 'كيف يتكامل Liri المحلي لمستخدم واحد مع تعدد المستأجرين السحابي في openliri.com وتسجيل الدخول الموحد ولوحة التحكم السحابية.',
    auth: 'تسجيل الدخول الموحد',
    console: 'فتح لوحة التحكم السحابية',
  },
};

export interface CloudPageCopy {
  title: string;
  description: string;
  eyebrow: string;
  heroTitle: string;
  heroDesc: string;
  ctaAuth: string;
  ctaConsole: string;
  cards: Array<{ title: string; desc: string }>;
  authTitle: string;
  authIntro: string;
  authSteps: string[];
  authNote: string;
  consoleTitle: string;
  consoleIntro: string;
  consolePoints: string[];
  consoleNote: string;
  boundaryTitle: string;
  boundaryPoints: Array<{ title: string; desc: string }>;
  docsTitle: string;
  docsIntro: string;
  docsLink: string;
  fallbackNote: string;
}

export const cloudPageCopy: Record<'zh' | 'en', CloudPageCopy> = {
  zh: {
    title: '云端服务',
    description: 'Liri 本机单用户与 openliri.com 云端多租户的统一认证、云控制台与数据边界说明。',
    eyebrow: 'openliri.com · Cloud',
    heroTitle: 'Liri 本地优先，openliri.com 承接云端多租户',
    heroDesc:
      'Liri 本机保持单用户、离线可用；需要云端能力时，通过 openliri 统一认证登录并进入云控制台。租户、成员、权限与云端资源由 openliri.com 服务端权威管理。',
    ctaAuth: '统一认证登录',
    ctaConsole: '打开云控制台',
    cards: [
      {
        title: '本机单用户',
        desc: '本地会话、项目与文件默认留在本机，以当前系统用户为隔离边界，不要求登录即可使用。',
      },
      {
        title: '云端多租户',
        desc: 'openliri.com 管理账号、租户/组织、成员角色、云端会话、配额与计费等云端资源。',
      },
      {
        title: '明确的数据边界',
        desc: '本地数据默认不上传；云端数据权威源在云端，Liri 仅按账号隔离缓存并支持登出清理。',
      },
    ],
    authTitle: '统一认证登录',
    authIntro:
      'Liri 使用 openliri 统一账号认证，采用 OIDC/OAuth2 Authorization Code + PKCE；桌面端通过系统浏览器完成登录，必要时使用 Device Code 兜底。',
    authSteps: [
      '在 Liri 中选择登录云端账号，打开 openliri 统一认证页面。',
      '完成账号与租户选择后，授权 Liri 访问对应的云端服务。',
      '登录凭证保存在系统安全存储中；本地功能不会因未登录而被阻断。',
    ],
    authNote: '云端 access token 只用于调用云端 API，不会自动成为本地 daemon 的管理权限。',
    consoleTitle: '云控制台',
    consoleIntro:
      '云控制台是 openliri.com 的云端管理入口，用于查看和管理需要登录的云端资源。',
    consolePoints: [
      '账号、租户/组织与成员权限管理。',
      '云端会话、云端工作区与云端任务。',
      '云端模型服务、配额、用量与计费信息。',
    ],
    consoleNote: '云控制台是独立部署的动态服务；本静态官网只提供入口链接，不处理登录凭据或租户数据。',
    boundaryTitle: '本地与云端边界',
    boundaryPoints: [
      {
        title: '本地数据',
        desc: '位于 ~/.pyapp 的本地会话、项目与设置默认只属于本机；上传本地内容到云端需要显式操作。',
      },
      {
        title: '云端数据与缓存',
        desc: '云端会话与工作区以服务端为准；本地云端缓存按账号/租户分桶，登出或切换账号时可隔离清理。',
      },
      {
        title: '认证与本地 API',
        desc: '本地回环 API 仍使用本地身份；云端 token 不用于本地管理接口，远程访问需要独立的配对/授权设计。',
      },
    ],
    docsTitle: '更多文档',
    docsIntro: '安装、配置、权限、沙箱与命令参考见使用文档；云端接口与部署细节将在云端服务上线后补充。',
    docsLink: '查看使用文档',
    fallbackNote: 'This page is currently available in Chinese and English.',
  },
  en: {
    title: 'Cloud services',
    description: 'How Liri local single-user mode works with openliri.com cloud multi-tenancy, unified sign-in and the cloud console.',
    eyebrow: 'openliri.com · Cloud',
    heroTitle: 'Liri stays local-first; openliri.com provides cloud multi-tenancy',
    heroDesc:
      'Liri remains a single-user, offline-capable local app. When cloud capabilities are needed, sign in through openliri unified authentication and open the cloud console. Tenants, members, permissions and cloud resources are authoritatively managed by openliri.com.',
    ctaAuth: 'Unified sign-in',
    ctaConsole: 'Open cloud console',
    cards: [
      {
        title: 'Local single-user',
        desc: 'Local sessions, projects and files stay on your machine under your OS user. No sign-in is required for local use.',
      },
      {
        title: 'Cloud multi-tenant',
        desc: 'openliri.com manages accounts, tenants/organizations, member roles, cloud sessions, quotas and billing.',
      },
      {
        title: 'Clear data boundary',
        desc: 'Local data is not uploaded by default. Cloud data is authoritative in the cloud; Liri caches it per account with logout cleanup.',
      },
    ],
    authTitle: 'Unified sign-in',
    authIntro:
      'Liri uses openliri unified account authentication with OIDC/OAuth2 Authorization Code + PKCE. Desktop sign-in opens the system browser, with Device Code as a fallback.',
    authSteps: [
      'Choose cloud sign-in in Liri to open the openliri authentication page.',
      'Select your account and tenant, then authorize Liri to access the requested cloud services.',
      'Credentials are stored in the OS secure storage; local features remain available when signed out.',
    ],
    authNote: 'Cloud access tokens are only for cloud APIs and are not local daemon admin credentials.',
    consoleTitle: 'Cloud console',
    consoleIntro:
      'The cloud console is the openliri.com management entry for signed-in cloud resources.',
    consolePoints: [
      'Account, tenant/organization and member permission management.',
      'Cloud sessions, cloud workspaces and cloud tasks.',
      'Cloud model services, quotas, usage and billing.',
    ],
    consoleNote: 'The console is a separately deployed dynamic service. This static website only links to it and never handles credentials or tenant data.',
    boundaryTitle: 'Local and cloud boundary',
    boundaryPoints: [
      {
        title: 'Local data',
        desc: 'Local sessions, projects and settings under ~/.pyapp stay local by default; uploading to the cloud requires an explicit action.',
      },
      {
        title: 'Cloud data and cache',
        desc: 'Cloud sessions and workspaces are authoritative on the server; local cloud caches are partitioned by account/tenant and can be cleared on logout.',
      },
      {
        title: 'Auth and local API',
        desc: 'The local loopback API keeps local identity; cloud tokens are not local admin credentials. Remote access requires a separate pairing/authorization design.',
      },
    ],
    docsTitle: 'More documentation',
    docsIntro: 'See the docs for installation, configuration, permissions, sandbox and command reference. Cloud API and deployment details will follow when cloud services launch.',
    docsLink: 'Read the docs',
    fallbackNote: 'This page is currently available in Chinese and English.',
  },
};
