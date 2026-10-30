import type { Language, ServiceCategory } from "../types/service";

export const translations = {
  en: {
    brand: "Mableton Access",
    tagline: "Mableton services and local information",
    heroEyebrow: "FOR MABLETON RESIDENTS",
    introduction:
      "Find a City department, check Council meetings and records, or get help with a question about local services.",
    sourceNotice:
      "These are starting points, not verified service instructions. City pages may be in English; confirm current details with the City.",
    resourcesHeading: "What can we help you find?",
    searchLabel: "Search city resources",
    searchPlaceholder: "Try “city clerk” or “planning”",
    categoryLabel: "Browse a topic",
    allCategories: "All topics",
    resultCount: (count: number) => `${count} ${count === 1 ? "resource" : "resources"} to explore`,
    noResults: "We couldn't find a match. Try another word or browse all topics.",
    openDetails: "Take a look",
    detailsHeading: "About this resource",
    backToResults: "Back to all resources",
    agency: "Responsible agency (based on source)",
    accessInstructions: "A good next step",
    officialSource: "Provided source",
    visitSource: "Open the official website",
    sourceCouldNotBeReviewed: "Source content needs City review",
    accessibilityHeading: "Make this page work for you",
    language: "Choose your language",
    english: "English",
    spanish: "Español",
    chinese: "中文",
    vietnamese: "Tiếng Việt",
    korean: "한국어",
    decreaseText: "Make text smaller",
    increaseText: "Make text larger",
    textSize: "Text size",
    highContrast: "Use high contrast",
    speech: "Listen to this description",
    stopSpeech: "Stop audio",
    speechUnavailable:
      "Audio isn't available in this browser. The full description is here to read.",
    voiceUnavailable: (language: string) =>
      `This device doesn't have a ${language} voice. The full description is here to read.`,
    speechError:
      "Audio couldn't start just now. The full description is here to read.",
    categoryNames: {
      government: "City information",
      "resident-resources": "Resources for residents",
      planning: "Planning",
      "city-clerk": "City Clerk's office",
      "public-participation": "Meetings & participation",
    } satisfies Record<ServiceCategory, string>,
    cityResources: "Official City website",
    footerLabel: "An independent student project, made with care for our community.",
    residentHelp: "Search the service directory",
    helperDescription:
      "Tell us what you're looking for. We'll look through the saved resources on this device—no AI needed.",
    helperInputLabel: "Search services and resources",
    helperPlaceholder: "Try a short phrase, like “planning” or “city clerk”",
    helperSubmit: "Find a place to start",
    helperFootnote: "This directory search stays on this device and does not send your question to a server.",
    helperResults: (count: number) =>
      `I found ${count} ${count === 1 ? "link that may help" : "links that may help"}. See below.`,
    helperNoResults:
      "I didn’t find a match. Try a shorter search or browse all the links below.",
    skipToContent: "Skip to main content",
    homeLabel: "home",
    mainNavigation: "Main navigation",
    primaryNavigation: "Explore city information",
    navServices: "Find a service",
    navDepartments: "Departments",
    navUpdates: "Meetings & documents",
    departmentsHeading: "City departments",
    departmentsDescription:
      "See what each department handles and open its official City page for current details.",
    departmentSearchLabel: "Search departments",
    departmentSearchPlaceholder: "Try “parks”, “permits”, or “records”",
    departmentResultCount: (count: number) =>
      `${count} ${count === 1 ? "department" : "departments"}`,
    departmentNoResults: "No departments match. Try another word.",
    departmentSourceNotice:
      "These plain-language summaries are based on City department pages and were checked October 29, 2026. Translations are drafts, and official pages may be in English. Use each official page for current details.",
    departmentSource: "Official City page",
    departmentChecked: "Summary checked",
    updatesHeading: "Meetings, agendas & City documents",
    updatesDescription:
      "Browse upcoming City meetings and recent meeting records, agendas, minutes, and recordings.",
    updatesSourceNotice:
      "Live meeting schedules and posted records come from the public CivicClerk portal. Mableton.gov remains the official source for City information, and new notices may appear there first.",
    calendarTitle: "City calendar",
    calendarDescription:
      "See upcoming City meetings and community events, with dates, times, locations, and event details.",
    agendasTitle: "Agendas and minutes",
    agendasDescription:
      "Search current and past agendas and minutes for City boards and commissions.",
    archivesTitle: "City archives",
    archivesDescription:
      "Browse recent City records and search for budgets, ordinances, plans, meeting materials, and other published documents.",
    openOfficialPage: "Open official City page",
  },
  es: {
    brand: "Mableton Access",
    tagline: "Servicios e información local de Mableton",
    heroEyebrow: "PARA RESIDENTES DE MABLETON",
    introduction:
      "Encuentre un departamento municipal, consulte reuniones y registros del Concejo u obtenga ayuda con una pregunta sobre servicios locales.",
    sourceNotice:
      "Estos son puntos de partida, no instrucciones de servicios verificadas. Las páginas municipales pueden estar en inglés. Confirme los detalles vigentes con la Ciudad.",
    resourcesHeading: "¿Qué le gustaría encontrar?",
    searchLabel: "Buscar recursos municipales",
    searchPlaceholder: "Pruebe «secretaría municipal» o «planificación»",
    categoryLabel: "Explorar un tema",
    allCategories: "Todos los temas",
    resultCount: (count: number) =>
      `${count} ${count === 1 ? "recurso para explorar" : "recursos para explorar"}`,
    noResults:
      "No encontramos resultados. Pruebe otra palabra o explore todos los temas.",
    openDetails: "Ver recurso",
    detailsHeading: "Acerca de este recurso",
    backToResults: "Volver a todos los recursos",
    agency: "Agencia responsable (según la fuente)",
    accessInstructions: "Un buen siguiente paso",
    officialSource: "Fuente proporcionada",
    visitSource: "Abrir el sitio web oficial",
    sourceCouldNotBeReviewed: "La Ciudad debe revisar el contenido",
    accessibilityHeading: "Adapte la página a sus necesidades",
    language: "Elija su idioma",
    english: "English",
    spanish: "Español",
    chinese: "中文",
    vietnamese: "Tiếng Việt",
    korean: "한국어",
    decreaseText: "Reducir el texto",
    increaseText: "Aumentar el texto",
    textSize: "Tamaño del texto",
    highContrast: "Usar alto contraste",
    speech: "Escuchar esta descripción",
    stopSpeech: "Detener audio",
    speechUnavailable:
      "El audio no está disponible en este navegador. Puede leer la descripción completa aquí.",
    voiceUnavailable: (language: string) =>
      `Este dispositivo no tiene una voz en ${language}. Puede leer la descripción completa aquí.`,
    speechError:
      "No se pudo iniciar el audio. Puede leer la descripción completa aquí.",
    categoryNames: {
      government: "Información municipal",
      "resident-resources": "Recursos para residentes",
      planning: "Planificación",
      "city-clerk": "Oficina de la Secretaría Municipal",
      "public-participation": "Reuniones y participación",
    } satisfies Record<ServiceCategory, string>,
    cityResources: "Sitio web oficial de la Ciudad",
    footerLabel: "Un proyecto estudiantil independiente, creado con cariño para la comunidad.",
    residentHelp: "Buscar en el directorio de servicios",
    helperDescription:
      "Cuéntenos qué busca. Revisaremos los recursos guardados en este dispositivo, sin usar IA.",
    helperInputLabel: "Buscar servicios y recursos",
    helperPlaceholder: "Pruebe una frase corta, como «planificación» o «secretaría»",
    helperSubmit: "Encontrar por dónde empezar",
    helperFootnote: "Esta búsqueda del directorio permanece en su dispositivo y no envía su consulta a un servidor.",
    helperResults: (count: number) =>
      `Encontré ${count} ${count === 1 ? "enlace que podría ayudarle" : "enlaces que podrían ayudarle"}. Véalos abajo.`,
    helperNoResults:
      "No encontré resultados. Pruebe una búsqueda más corta o explore todos los enlaces.",
    skipToContent: "Saltar al contenido principal",
    homeLabel: "inicio",
    mainNavigation: "Navegación principal",
    primaryNavigation: "Explorar información municipal",
    navServices: "Buscar un servicio",
    navDepartments: "Departamentos",
    navUpdates: "Reuniones y documentos",
    departmentsHeading: "Departamentos municipales",
    departmentsDescription:
      "Consulte las funciones de cada departamento y abra su página oficial para ver información vigente.",
    departmentSearchLabel: "Buscar departamentos",
    departmentSearchPlaceholder: "Pruebe «parques», «permisos» o «registros»",
    departmentResultCount: (count: number) =>
      `${count} ${count === 1 ? "departamento" : "departamentos"}`,
    departmentNoResults: "No hay departamentos que coincidan. Pruebe otra palabra.",
    departmentSourceNotice:
      "Estos resúmenes sencillos se basan en páginas municipales y se revisaron el 29 de octubre de 2026. Las traducciones son borradores y las páginas oficiales pueden estar en inglés. Para información vigente, consulte cada página oficial.",
    departmentSource: "Página oficial municipal",
    departmentChecked: "Resumen revisado",
    updatesHeading: "Reuniones, agendas y documentos municipales",
    updatesDescription:
      "Consulte próximas reuniones municipales y registros, agendas, actas y grabaciones recientes.",
    updatesSourceNotice:
      "Los horarios y registros publicados provienen del portal público CivicClerk. Mableton.gov sigue siendo la fuente oficial de información municipal y allí pueden aparecer primero los avisos nuevos.",
    calendarTitle: "Calendario municipal",
    calendarDescription:
      "Consulte próximas reuniones y actividades comunitarias, con fechas, horas, lugares y detalles.",
    agendasTitle: "Agendas y actas",
    agendasDescription:
      "Busque agendas y actas actuales y anteriores de las juntas y comisiones municipales.",
    archivesTitle: "Archivo municipal",
    archivesDescription:
      "Consulte archivos recientes de la Ciudad y busque presupuestos, ordenanzas, planes, materiales de reuniones y otros documentos publicados.",
    openOfficialPage: "Abrir página oficial municipal",
  },
  zh: {
    brand: "Mableton Access",
    tagline: "Mableton 服务与本地信息",
    heroEyebrow: "面向 MABLETON 居民",
    introduction: "查找市政府部门，查看市议会会议与记录，或咨询本地服务问题。",
    sourceNotice: "以下内容仅供查找入口，并非已核实的服务说明。市政府网页可能只有英文版。请向市政府确认最新信息。",
    resourcesHeading: "您想查找什么？",
    searchLabel: "搜索城市资源",
    searchPlaceholder: "试试“市书记官”或“规划”",
    categoryLabel: "浏览主题",
    allCategories: "所有主题",
    resultCount: (count: number) => `${count} 项资源`,
    noResults: "没有找到匹配内容。请换个词，或浏览所有主题。",
    openDetails: "查看资源",
    detailsHeading: "关于此资源",
    backToResults: "返回所有资源",
    agency: "负责机构（根据来源）",
    accessInstructions: "下一步建议",
    officialSource: "提供的来源",
    visitSource: "打开官方网站",
    sourceCouldNotBeReviewed: "内容仍需市政府审核",
    accessibilityHeading: "按您的需要调整页面",
    language: "选择语言",
    english: "English",
    spanish: "Español",
    chinese: "中文",
    vietnamese: "Tiếng Việt",
    korean: "한국어",
    decreaseText: "缩小文字",
    increaseText: "放大文字",
    textSize: "文字大小",
    highContrast: "使用高对比度",
    speech: "朗读此说明",
    stopSpeech: "停止朗读",
    speechUnavailable: "此浏览器无法播放语音。您可以阅读此处的完整说明。",
    voiceUnavailable: (language: string) => `此设备没有${language}语音。您可以阅读此处的完整说明。`,
    speechError: "语音暂时无法播放。您可以阅读此处的完整说明。",
    categoryNames: {
      government: "城市信息",
      "resident-resources": "居民资源",
      planning: "城市规划",
      "city-clerk": "市书记官办公室",
      "public-participation": "会议与公众参与",
    } satisfies Record<ServiceCategory, string>,
    cityResources: "市政府官方网站",
    footerLabel: "这是一个独立的学生项目，旨在服务本地社区。",
    residentHelp: "您想查找什么？",
    helperDescription: "告诉我们您在找什么。我们会搜索此设备上保存的资源，无需AI。",
    helperInputLabel: "搜索服务和资源",
    helperPlaceholder: "试试简短词语，例如“规划”或“市书记官”",
    helperSubmit: "查找起点",
    helperFootnote: "此目录搜索仅在本设备上进行，不会将查询发送到服务器。",
    helperResults: (count: number) => `我找到 ${count} 个可能有帮助的链接，请看下方。`,
    helperNoResults: "没有找到匹配结果。请缩短搜索内容，或浏览下方所有链接。",
    skipToContent: "跳转到主要内容",
    homeLabel: "首页",
    mainNavigation: "主导航",
    primaryNavigation: "浏览市政信息",
    navServices: "查找服务",
    navDepartments: "部门",
    navUpdates: "会议与文件",
    departmentsHeading: "市政府部门",
    departmentsDescription: "了解各部门的职责，并打开市政府官方网站查看最新详情。",
    departmentSearchLabel: "搜索部门",
    departmentSearchPlaceholder: "试试“公园”、“许可证”或“记录”",
    departmentResultCount: (count: number) => `${count} 个部门`,
    departmentNoResults: "没有匹配的部门。请换个词搜索。",
    departmentSourceNotice:
      "这些简明摘要根据市政府部门网页整理，并于 2026 年 10 月 29 日核对。译文为草稿，官方网页可能只有英文版。最新详情请查看各部门官方网页。",
    departmentSource: "市政府官方网页",
    departmentChecked: "摘要核对日期",
    updatesHeading: "会议、议程与市政文件",
    updatesDescription: "查看即将举行的市政会议，以及近期会议记录、议程、会议纪要和录像。",
    updatesSourceNotice:
      "日程和已发布记录来自 CivicClerk 公共门户。Mableton.gov 仍是市政信息的官方来源，新通知可能会先在那里发布。",
    calendarTitle: "市政日历",
    calendarDescription: "查看即将举行的市政会议和社区活动，包括日期、时间、地点和详情。",
    agendasTitle: "议程与会议记录",
    agendasDescription: "搜索市政府委员会和各类委员会的当前及历史议程和会议记录。",
    archivesTitle: "市政档案",
    archivesDescription: "浏览市政府近期档案，并搜索预算、条例、规划、会议资料及其他已发布文件。",
    openOfficialPage: "打开市政府官方网页",
  },
  vi: {
    brand: "Mableton Access",
    tagline: "Dịch vụ và thông tin địa phương tại Mableton",
    heroEyebrow: "DÀNH CHO CƯ DÂN MABLETON",
    introduction: "Tìm phòng ban Thành phố, xem cuộc họp và hồ sơ Hội đồng, hoặc nhận trợ giúp về dịch vụ địa phương.",
    sourceNotice: "Đây là các liên kết tham khảo, không phải hướng dẫn dịch vụ đã được xác minh. Trang của Thành phố có thể chỉ bằng tiếng Anh. Vui lòng xác nhận thông tin mới nhất với Thành phố.",
    resourcesHeading: "Bạn muốn tìm thông tin gì?",
    searchLabel: "Tìm kiếm tài nguyên thành phố",
    searchPlaceholder: "Thử “văn phòng thư ký” hoặc “quy hoạch”",
    categoryLabel: "Duyệt theo chủ đề",
    allCategories: "Tất cả chủ đề",
    resultCount: (count: number) => `${count} tài nguyên`,
    noResults: "Không tìm thấy kết quả phù hợp. Hãy thử từ khác hoặc xem tất cả chủ đề.",
    openDetails: "Xem tài nguyên",
    detailsHeading: "Thông tin về tài nguyên này",
    backToResults: "Quay lại tất cả tài nguyên",
    agency: "Cơ quan phụ trách (theo nguồn)",
    accessInstructions: "Bước tiếp theo gợi ý",
    officialSource: "Nguồn được cung cấp",
    visitSource: "Mở trang web chính thức",
    sourceCouldNotBeReviewed: "Nội dung cần được Thành phố xem xét",
    accessibilityHeading: "Điều chỉnh trang theo nhu cầu của bạn",
    language: "Chọn ngôn ngữ",
    english: "English",
    spanish: "Español",
    chinese: "中文",
    vietnamese: "Tiếng Việt",
    korean: "한국어",
    decreaseText: "Giảm cỡ chữ",
    increaseText: "Tăng cỡ chữ",
    textSize: "Cỡ chữ",
    highContrast: "Bật độ tương phản cao",
    speech: "Nghe mô tả này",
    stopSpeech: "Dừng âm thanh",
    speechUnavailable: "Trình duyệt này không hỗ trợ phát giọng nói. Bạn có thể đọc toàn bộ mô tả tại đây.",
    voiceUnavailable: (language: string) => `Thiết bị này không có giọng đọc ${language}. Bạn có thể đọc toàn bộ mô tả tại đây.`,
    speechError: "Không thể phát âm thanh lúc này. Bạn có thể đọc toàn bộ mô tả tại đây.",
    categoryNames: {
      government: "Thông tin thành phố",
      "resident-resources": "Tài nguyên cho cư dân",
      planning: "Quy hoạch",
      "city-clerk": "Văn phòng thư ký thành phố",
      "public-participation": "Cuộc họp và tham gia cộng đồng",
    } satisfies Record<ServiceCategory, string>,
    cityResources: "Trang web chính thức của Thành phố",
    footerLabel: "Dự án độc lập của sinh viên, được thực hiện vì cộng đồng địa phương.",
    residentHelp: "Bạn đang tìm gì?",
    helperDescription: "Cho chúng tôi biết bạn đang tìm gì. Chúng tôi sẽ tìm trong tài nguyên lưu trên thiết bị này, không cần AI.",
    helperInputLabel: "Tìm dịch vụ và tài nguyên",
    helperPlaceholder: "Thử một cụm từ ngắn như “quy hoạch” hoặc “thư ký thành phố”",
    helperSubmit: "Tìm nơi để bắt đầu",
    helperFootnote: "Tìm kiếm danh mục này chỉ diễn ra trên thiết bị và không gửi truy vấn đến máy chủ.",
    helperResults: (count: number) => `Tôi tìm thấy ${count} liên kết có thể hữu ích. Xem bên dưới.`,
    helperNoResults: "Tôi chưa tìm thấy kết quả. Hãy thử từ khóa ngắn hơn hoặc xem tất cả liên kết bên dưới.",
    skipToContent: "Chuyển đến nội dung chính",
    homeLabel: "trang chủ",
    mainNavigation: "Điều hướng chính",
    primaryNavigation: "Khám phá thông tin của Thành phố",
    navServices: "Tìm dịch vụ",
    navDepartments: "Phòng ban",
    navUpdates: "Cuộc họp và tài liệu",
    departmentsHeading: "Các phòng ban của Thành phố",
    departmentsDescription:
      "Tìm hiểu nhiệm vụ của từng phòng ban và mở trang chính thức của Thành phố để xem thông tin hiện hành.",
    departmentSearchLabel: "Tìm phòng ban",
    departmentSearchPlaceholder: "Thử “công viên”, “giấy phép” hoặc “hồ sơ”",
    departmentResultCount: (count: number) => `${count} phòng ban`,
    departmentNoResults: "Không tìm thấy phòng ban phù hợp. Hãy thử từ khác.",
    departmentSourceNotice:
      "Các bản tóm tắt dễ hiểu này dựa trên trang của Thành phố và được kiểm tra ngày 29 tháng 10 năm 2026. Bản dịch vẫn là bản nháp; trang chính thức có thể chỉ bằng tiếng Anh. Hãy xem trang chính thức để biết thông tin hiện hành.",
    departmentSource: "Trang chính thức của Thành phố",
    departmentChecked: "Ngày kiểm tra nội dung",
    updatesHeading: "Cuộc họp, chương trình nghị sự và tài liệu",
    updatesDescription:
      "Xem các cuộc họp sắp tới cùng hồ sơ, chương trình nghị sự, biên bản và bản ghi gần đây.",
    updatesSourceNotice:
      "Lịch và hồ sơ đã công bố lấy từ cổng CivicClerk công khai. Mableton.gov vẫn là nguồn chính thức về thông tin của Thành phố; thông báo mới có thể xuất hiện ở đó trước.",
    calendarTitle: "Lịch của Thành phố",
    calendarDescription:
      "Xem các cuộc họp và sự kiện cộng đồng sắp tới cùng ngày, giờ, địa điểm và chi tiết.",
    agendasTitle: "Chương trình nghị sự và biên bản",
    agendasDescription:
      "Tìm chương trình nghị sự và biên bản hiện tại hoặc trước đây của các hội đồng và ủy ban Thành phố.",
    archivesTitle: "Kho lưu trữ của Thành phố",
    archivesDescription:
      "Xem hồ sơ gần đây của Thành phố và tìm ngân sách, sắc lệnh, quy hoạch, tài liệu họp cùng các tài liệu đã đăng khác.",
    openOfficialPage: "Mở trang chính thức của Thành phố",
  },
  ko: {
    brand: "Mableton Access",
    tagline: "Mableton 서비스와 지역 정보",
    heroEyebrow: "MABLETON 주민을 위한 안내",
    introduction: "시 담당 부서를 찾고, 시의회 회의와 기록을 확인하거나 지역 서비스에 대해 도움을 받으세요.",
    sourceNotice: "아래 링크는 정보를 찾기 위한 출발점이며, 확인된 서비스 안내가 아닙니다. 시 페이지는 영어로만 제공될 수 있습니다. 최신 내용은 시에 확인해 주세요.",
    resourcesHeading: "어떤 정보를 찾고 계신가요?",
    searchLabel: "시 자료 검색",
    searchPlaceholder: "“시 서기실” 또는 “도시 계획” 검색",
    categoryLabel: "주제별로 둘러보기",
    allCategories: "모든 주제",
    resultCount: (count: number) => `자료 ${count}개`,
    noResults: "검색 결과가 없습니다. 다른 단어를 검색하거나 모든 주제를 둘러보세요.",
    openDetails: "자료 보기",
    detailsHeading: "자료 안내",
    backToResults: "전체 자료로 돌아가기",
    agency: "담당 기관 (출처 기준)",
    accessInstructions: "다음 단계",
    officialSource: "제공된 출처",
    visitSource: "공식 웹사이트 열기",
    sourceCouldNotBeReviewed: "시의 내용 검토가 필요합니다",
    accessibilityHeading: "편한 방식으로 페이지 설정",
    language: "언어 선택",
    english: "English",
    spanish: "Español",
    chinese: "中文",
    vietnamese: "Tiếng Việt",
    korean: "한국어",
    decreaseText: "글자 작게",
    increaseText: "글자 크게",
    textSize: "글자 크기",
    highContrast: "고대비 사용",
    speech: "설명 듣기",
    stopSpeech: "음성 중지",
    speechUnavailable: "이 브라우저에서는 음성을 재생할 수 없습니다. 전체 설명을 화면에서 읽을 수 있습니다.",
    voiceUnavailable: (language: string) => `이 기기에는 ${language} 음성이 없습니다. 전체 설명을 화면에서 읽을 수 있습니다.`,
    speechError: "지금은 음성을 재생할 수 없습니다. 전체 설명을 화면에서 읽을 수 있습니다.",
    categoryNames: {
      government: "시 정보",
      "resident-resources": "주민 자료",
      planning: "도시 계획",
      "city-clerk": "시 서기실",
      "public-participation": "회의 및 주민 참여",
    } satisfies Record<ServiceCategory, string>,
    cityResources: "시 공식 웹사이트",
    footerLabel: "지역사회를 위해 만든 독립적인 학생 프로젝트입니다.",
    residentHelp: "무엇을 찾고 계신가요?",
    helperDescription: "찾으시는 내용을 알려주세요. AI 없이 이 기기에 저장된 자료를 찾아드립니다.",
    helperInputLabel: "서비스 및 자료 검색",
    helperPlaceholder: "“도시 계획” 또는 “시 서기실”처럼 짧게 입력해 보세요",
    helperSubmit: "정보 찾기",
    helperFootnote: "이 디렉터리 검색은 이 기기에서만 처리되며 서버로 전송되지 않습니다.",
    helperResults: (count: number) => `도움이 될 만한 링크 ${count}개를 찾았습니다. 아래에서 확인하세요.`,
    helperNoResults: "검색 결과가 없습니다. 검색어를 짧게 바꾸거나 아래 링크를 둘러보세요.",
    skipToContent: "본문으로 건너뛰기",
    homeLabel: "홈",
    mainNavigation: "주요 탐색",
    primaryNavigation: "시 정보 둘러보기",
    navServices: "서비스 찾기",
    navDepartments: "부서",
    navUpdates: "회의 및 문서",
    departmentsHeading: "시 부서",
    departmentsDescription: "각 부서의 업무를 확인하고 최신 정보는 공식 시 페이지에서 확인하세요.",
    departmentSearchLabel: "부서 검색",
    departmentSearchPlaceholder: "“공원”, “허가”, “기록” 검색",
    departmentResultCount: (count: number) => `부서 ${count}개`,
    departmentNoResults: "일치하는 부서가 없습니다. 다른 검색어를 입력해 보세요.",
    departmentSourceNotice:
      "이 쉬운 설명은 시 부서 페이지를 바탕으로 작성했으며 2026년 10월 29일 확인했습니다. 번역은 초안이며 공식 페이지는 영어로만 제공될 수 있습니다. 최신 정보는 각 공식 페이지에서 확인하세요.",
    departmentSource: "시 공식 페이지",
    departmentChecked: "요약 확인일",
    updatesHeading: "회의, 의제 및 시 문서",
    updatesDescription: "예정된 시 회의와 최근 회의 기록, 의제, 회의록 및 녹화 영상을 확인하세요.",
    updatesSourceNotice:
      "일정과 공개된 기록은 CivicClerk 공개 포털에서 제공됩니다. Mableton.gov는 시 정보의 공식 출처이며 새 공지가 그곳에 먼저 게시될 수 있습니다.",
    calendarTitle: "시 일정",
    calendarDescription: "예정된 시 회의와 지역 행사의 날짜, 시간, 장소 및 세부 정보를 확인하세요.",
    agendasTitle: "의제 및 회의록",
    agendasDescription: "시 위원회와 각종 위원회의 최신 및 과거 의제와 회의록을 검색하세요.",
    archivesTitle: "시 기록 보관소",
    archivesDescription: "최근 시 기록을 둘러보고 예산, 조례, 계획, 회의 자료 및 기타 게시 문서를 검색하세요.",
    openOfficialPage: "시 공식 페이지 열기",
  },
  pt: {
    brand: "Mableton Access",
    tagline: "Serviços e informações locais de Mableton",
    heroEyebrow: "PARA MORADORES DE MABLETON",
    introduction: "Encontre um departamento municipal, consulte reuniões e registros do Conselho ou tire dúvidas sobre serviços locais.",
    sourceNotice: "Estes são pontos de partida, não instruções de serviços verificadas. As páginas da Cidade podem estar apenas em inglês. Confirme as informações atuais com a Cidade.",
    resourcesHeading: "O que você gostaria de encontrar?",
    searchLabel: "Buscar recursos da cidade",
    searchPlaceholder: "Experimente “secretaria municipal” ou “planejamento”",
    categoryLabel: "Explore por assunto",
    allCategories: "Todos os assuntos",
    resultCount: (count: number) => `${count} ${count === 1 ? "recurso para explorar" : "recursos para explorar"}`,
    noResults: "Não encontramos resultados. Tente outra palavra ou explore todos os assuntos.",
    openDetails: "Ver recurso",
    detailsHeading: "Sobre este recurso",
    backToResults: "Voltar a todos os recursos",
    agency: "Órgão responsável (segundo a fonte)",
    accessInstructions: "Uma boa próxima etapa",
    officialSource: "Fonte fornecida",
    visitSource: "Abrir o site oficial",
    sourceCouldNotBeReviewed: "O conteúdo precisa ser revisado pela Cidade",
    accessibilityHeading: "Adapte a página às suas necessidades",
    language: "Escolha seu idioma",
    english: "English",
    spanish: "Español",
    chinese: "中文",
    vietnamese: "Tiếng Việt",
    korean: "한국어",
    portuguese: "Português",
    decreaseText: "Diminuir o texto",
    increaseText: "Aumentar o texto",
    textSize: "Tamanho do texto",
    highContrast: "Usar alto contraste",
    speech: "Ouvir esta descrição",
    stopSpeech: "Parar o áudio",
    speechUnavailable: "O áudio não está disponível neste navegador. Você pode ler a descrição completa aqui.",
    voiceUnavailable: (language: string) => `Este dispositivo não tem uma voz em ${language}. Você pode ler a descrição completa aqui.`,
    speechError: "Não foi possível iniciar o áudio agora. Você pode ler a descrição completa aqui.",
    categoryNames: {
      government: "Informações da cidade",
      "resident-resources": "Recursos para moradores",
      planning: "Planejamento",
      "city-clerk": "Secretaria municipal",
      "public-participation": "Reuniões e participação",
    } satisfies Record<ServiceCategory, string>,
    cityResources: "Site oficial da Cidade",
    footerLabel: "Um projeto estudantil independente, feito com carinho para a comunidade local.",
    residentHelp: "O que você está procurando?",
    helperDescription: "Conte o que você procura. Vamos pesquisar os recursos salvos neste dispositivo, sem usar IA.",
    helperInputLabel: "Pesquisar serviços e recursos",
    helperPlaceholder: "Experimente uma frase curta, como “planejamento” ou “secretaria municipal”",
    helperSubmit: "Encontrar por onde começar",
    helperFootnote: "Esta busca no diretório fica neste dispositivo e não envia a consulta a um servidor.",
    helperResults: (count: number) => `Encontrei ${count} ${count === 1 ? "link que pode ajudar" : "links que podem ajudar"}. Veja abaixo.`,
    helperNoResults: "Não encontrei resultados. Tente uma busca mais curta ou explore todos os links.",
    skipToContent: "Pular para o conteúdo principal",
    homeLabel: "início",
    mainNavigation: "Navegação principal",
    primaryNavigation: "Explore informações municipais",
    navServices: "Buscar serviço",
    navDepartments: "Departamentos",
    navUpdates: "Reuniões e documentos",
    departmentsHeading: "Departamentos municipais",
    departmentsDescription:
      "Veja as funções de cada departamento e abra a página oficial da Cidade para consultar informações atuais.",
    departmentSearchLabel: "Buscar departamentos",
    departmentSearchPlaceholder: "Experimente “parques”, “licenças” ou “registros”",
    departmentResultCount: (count: number) =>
      `${count} ${count === 1 ? "departamento" : "departamentos"}`,
    departmentNoResults: "Nenhum departamento encontrado. Tente outra palavra.",
    departmentSourceNotice:
      "Estes resumos em linguagem simples foram baseados nas páginas municipais e conferidos em 29 de outubro de 2026. As traduções são rascunhos e as páginas oficiais podem estar apenas em inglês. Para informações atuais, consulte cada página oficial.",
    departmentSource: "Página oficial da Cidade",
    departmentChecked: "Resumo conferido",
    updatesHeading: "Reuniões, pautas e documentos municipais",
    updatesDescription:
      "Consulte próximas reuniões municipais e registros, pautas, atas e gravações recentes.",
    updatesSourceNotice:
      "Agendas e registros publicados vêm do portal público CivicClerk. Mableton.gov continua sendo a fonte oficial de informações municipais, e novos avisos podem aparecer lá primeiro.",
    calendarTitle: "Calendário municipal",
    calendarDescription:
      "Veja próximas reuniões municipais e eventos comunitários, com datas, horários, locais e detalhes.",
    agendasTitle: "Pautas e atas",
    agendasDescription:
      "Pesquise pautas e atas atuais e anteriores das juntas e comissões municipais.",
    archivesTitle: "Arquivo municipal",
    archivesDescription:
      "Consulte registros recentes da Cidade e pesquise orçamentos, decretos, planos, materiais de reuniões e outros documentos publicados.",
    openOfficialPage: "Abrir página oficial da Cidade",
  },
} satisfies Record<Language, Translation>;

export const assistantTranslations = {
  en: {
    title: "Ask Mableton AI",
    automatedLabel: "Automated informational assistance",
    description:
      "Ask your own question about public services. The AI can read official government pages beyond the examples below.",
    disclaimer:
      "Not a City representative or decision-maker. Questions in English or Spanish are sent to Google Gemini, which can read official government pages and use reviewed local records. Page access and answers may be incomplete or wrong. Do not include personal, financial, or sensitive information. Check the cited sources before acting.",
    questionLabel: "Ask a question (English or Spanish)",
    placeholder: "For example, “Where can I find city meeting information?”",
    submit: "Ask",
    loading: "Reading official government sources…",
    sourcesLabel: "Official sources",
    checkedLabel: "Information checked",
    retrievedLabel: "Page read",
    sourcesUnavailable: "The government pages could not be read right now. Please try again, or choose Local search above to browse saved resources.",
    timeout: "The AI took too long to respond. Please try your question again, or choose Local search above to browse saved resources without AI.",
    listen: "Listen to this answer",
    responseLabel: "Mableton AI response",
    languageNotice:
      "This assistant currently answers in English and Spanish. Switch the page language to either language to ask a question.",
    staticUnavailable:
      "The AI assistant is disabled in this build. You can still search the verified service directory below.",
    unavailable:
      "The AI could not answer right now. Please try again, or choose Local search above to browse saved resources without AI.",
    rateLimited:
      "The assistant has reached its request limit for now. Please try again later or search the service directory below.",
    suggestionsLabel: "Suggested questions",
    suggestions: [
      "How do I find my City Council district?",
      "Where can I find city meeting information?",
      "How do I contact city government?",
      "Where can I find planning and zoning information?",
      "What does the City Clerk help residents with?",
    ],
  },
  es: {
    title: "Pregunte a la IA de Mableton",
    automatedLabel: "Asistencia informativa automatizada",
    description:
      "Haga su propia pregunta sobre servicios públicos. La IA puede leer páginas gubernamentales oficiales más allá de los ejemplos.",
    disclaimer:
      "No representa a la Ciudad ni toma decisiones oficiales. Las preguntas en inglés o español se envían a Google Gemini, que puede leer páginas gubernamentales y usar registros locales revisados. El acceso y las respuestas pueden ser incompletos o incorrectos. No incluya información personal, financiera ni confidencial. Consulte las fuentes citadas antes de actuar.",
    questionLabel: "Haga una pregunta (en inglés o español)",
    placeholder: "Por ejemplo: «¿Dónde encuentro información sobre las reuniones municipales?»",
    submit: "Preguntar",
    loading: "Leyendo fuentes gubernamentales oficiales…",
    sourcesLabel: "Fuentes oficiales",
    checkedLabel: "Información revisada",
    retrievedLabel: "Página leída",
    sourcesUnavailable: "No se pudieron leer las páginas gubernamentales. Inténtelo de nuevo o elija Búsqueda local arriba para consultar los recursos guardados.",
    timeout: "La IA tardó demasiado en responder. Inténtelo de nuevo o elija Búsqueda local arriba para consultar los recursos guardados sin IA.",
    listen: "Escuchar esta respuesta",
    responseLabel: "Respuesta de la IA de Mableton",
    languageNotice:
      "Este asistente responde en inglés y español. Cambie el idioma de la página a uno de ellos para hacer una pregunta.",
    staticUnavailable:
      "El asistente de IA está desactivado en esta versión. Aún puede buscar en el directorio de servicios verificados de abajo.",
    unavailable:
      "La IA no pudo responder ahora. Inténtelo de nuevo o elija Búsqueda local arriba para consultar los recursos guardados sin IA.",
    rateLimited:
      "El asistente alcanzó su límite de solicitudes por ahora. Inténtelo más tarde o busque en el directorio de servicios.",
    suggestionsLabel: "Preguntas sugeridas",
    suggestions: [
      "¿Cómo encuentro mi distrito del Concejo Municipal?",
      "¿Dónde encuentro información sobre las reuniones municipales?",
      "¿Cómo me comunico con el gobierno municipal?",
      "¿Dónde encuentro información sobre planificación y zonificación?",
      "¿Qué hace la Secretaría Municipal?",
    ],
  },
  zh: {
    title: "询问 Mableton AI",
    automatedLabel: "自动信息协助",
    description: "询问 Mableton 市服务，并查找官方公共资源中的信息。",
    disclaimer:
      "本助手不代表市政府，也不作官方决定。英语或西班牙语问题会发送至 Google Gemini，以读取政府官方网页和已审查的本地记录。访问和答案可能不完整或有误。请勿输入个人、财务或敏感信息。采取行动前请查看引用的来源。",
    questionLabel: "提问（支持英语或西班牙语）",
    placeholder: "例如：“在哪里可以查看市议会会议资料？”",
    submit: "提问",
    loading: "正在查找官方资源…",
    sourcesLabel: "官方来源",
    checkedLabel: "信息核对日期",
    retrievedLabel: "网页读取日期",
    sourcesUnavailable: "目前无法读取政府网页。请重试；下方服务目录仍可使用。",
    timeout: "AI 回答超时。请重试，或选择上方的“本地搜索”，无需 AI 即可浏览已保存的资源。",
    listen: "朗读此回答",
    responseLabel: "Mableton AI 回答",
    languageNotice: "此助手目前仅用英语或西班牙语回答。请切换页面语言后提问。",
    staticUnavailable: "此版本已停用 AI 助手。您仍可在下方搜索已核对的服务目录。",
    unavailable: "AI 助手暂时无法使用。您仍可在下方搜索已核对的服务目录。",
    rateLimited: "助手暂时已达到请求上限。请稍后再试，或搜索下方服务目录。",
    suggestionsLabel: "建议问题",
    suggestions: [
      "如何查找我的市议会选区？",
      "在哪里可以查看市政会议资料？",
      "如何联系市政府？",
      "在哪里可以查找规划和分区信息？",
      "市书记官办公室可以为居民提供哪些帮助？",
    ],
  },
  vi: {
    title: "Hỏi Mableton AI",
    automatedLabel: "Hỗ trợ thông tin tự động",
    description: "Hỏi về dịch vụ của Thành phố Mableton và tìm thông tin trong các nguồn công khai chính thức.",
    disclaimer:
      "Trợ lý không đại diện cho Thành phố hoặc đưa ra quyết định chính thức. Câu hỏi tiếng Anh hoặc Tây Ban Nha được gửi đến Google Gemini để đọc trang chính phủ và hồ sơ địa phương đã xem xét. Truy cập và câu trả lời có thể thiếu hoặc sai. Không nhập thông tin cá nhân, tài chính hay nhạy cảm. Kiểm tra nguồn trích dẫn trước khi hành động.",
    questionLabel: "Đặt câu hỏi (bằng tiếng Anh hoặc tiếng Tây Ban Nha)",
    placeholder: "Ví dụ: “Tôi có thể tìm thông tin cuộc họp của Thành phố ở đâu?”",
    submit: "Hỏi",
    loading: "Đang tìm trong nguồn chính thức…",
    sourcesLabel: "Nguồn chính thức",
    checkedLabel: "Ngày kiểm tra thông tin",
    retrievedLabel: "Ngày đọc trang",
    sourcesUnavailable: "Hiện không thể đọc trang chính phủ. Hãy thử lại; danh mục dịch vụ vẫn khả dụng.",
    timeout: "AI phản hồi quá lâu. Hãy thử lại hoặc chọn Tìm trên thiết bị ở trên để xem tài nguyên đã lưu mà không cần AI.",
    listen: "Nghe câu trả lời này",
    responseLabel: "Câu trả lời từ Mableton AI",
    languageNotice: "Trợ lý hiện chỉ trả lời bằng tiếng Anh hoặc tiếng Tây Ban Nha. Hãy đổi ngôn ngữ trang trước khi hỏi.",
    staticUnavailable: "Trợ lý AI đã bị tắt trong bản này. Bạn vẫn có thể tìm trong danh mục dịch vụ đã kiểm tra bên dưới.",
    unavailable: "Trợ lý AI tạm thời không hoạt động. Bạn vẫn có thể tìm trong danh mục dịch vụ đã kiểm tra bên dưới.",
    rateLimited: "Trợ lý đã đạt giới hạn yêu cầu tạm thời. Hãy thử lại sau hoặc tìm trong danh mục dịch vụ.",
    suggestionsLabel: "Câu hỏi gợi ý",
    suggestions: [
      "Làm thế nào để tìm khu vực Hội đồng Thành phố của tôi?",
      "Tôi có thể tìm thông tin cuộc họp của Thành phố ở đâu?",
      "Làm thế nào để liên hệ chính quyền Thành phố?",
      "Tôi có thể tìm thông tin quy hoạch và phân vùng ở đâu?",
      "Văn phòng Thư ký Thành phố giúp cư dân những gì?",
    ],
  },
  ko: {
    title: "Mableton AI에 질문하기",
    automatedLabel: "자동 정보 안내",
    description: "Mableton 시 서비스에 관해 질문하고 공식 공개 자료에서 정보를 찾아보세요.",
    disclaimer:
      "시를 대표하거나 공식 결정을 내리지 않습니다. 영어 또는 스페인어 질문은 공식 정부 웹페이지와 검토된 지역 기록을 읽는 Google Gemini로 전송됩니다. 접근과 답변은 불완전하거나 틀릴 수 있습니다. 개인, 금융 또는 민감한 정보를 입력하지 마세요. 행동하기 전에 인용된 출처를 확인하세요.",
    questionLabel: "질문하기 (영어 또는 스페인어)",
    placeholder: "예: “시의회 회의 정보는 어디에서 찾을 수 있나요?”",
    submit: "질문하기",
    loading: "공식 자료를 확인하는 중…",
    sourcesLabel: "공식 출처",
    checkedLabel: "정보 확인일",
    retrievedLabel: "페이지 읽은 날짜",
    sourcesUnavailable: "현재 정부 페이지를 읽을 수 없습니다. 다시 시도하세요. 서비스 목록은 계속 이용할 수 있습니다.",
    timeout: "AI 응답 시간이 초과되었습니다. 다시 시도하거나 위의 기기 내 검색에서 AI 없이 저장된 자료를 찾아보세요.",
    listen: "답변 듣기",
    responseLabel: "Mableton AI 답변",
    languageNotice: "현재 영어와 스페인어로만 답변합니다. 질문하려면 페이지 언어를 변경하세요.",
    staticUnavailable: "이 빌드에서는 AI 도우미가 비활성화되어 있습니다. 아래의 확인된 서비스 디렉터리를 검색할 수 있습니다.",
    unavailable: "AI 도우미를 일시적으로 사용할 수 없습니다. 아래에서 확인된 서비스 디렉터리를 검색할 수 있습니다.",
    rateLimited: "현재 요청 한도에 도달했습니다. 나중에 다시 시도하거나 아래 서비스 디렉터리를 검색하세요.",
    suggestionsLabel: "추천 질문",
    suggestions: [
      "내 시의회 선거구를 어떻게 찾나요?",
      "시 회의 정보는 어디에서 찾을 수 있나요?",
      "시 정부에 어떻게 연락하나요?",
      "도시 계획 및 용도지역 정보는 어디에서 찾을 수 있나요?",
      "시 서기관실은 주민에게 어떤 도움을 주나요?",
    ],
  },
  pt: {
    title: "Pergunte à IA de Mableton",
    automatedLabel: "Assistência informativa automatizada",
    description: "Pergunte sobre os serviços da Cidade de Mableton e encontre informações em fontes públicas oficiais.",
    disclaimer:
      "Não representa a Cidade nem toma decisões oficiais. Perguntas em inglês ou espanhol são enviadas ao Google Gemini, que pode ler páginas governamentais oficiais e registros locais revisados. O acesso e as respostas podem ser incompletos ou incorretos. Não inclua dados pessoais, financeiros ou confidenciais. Confira as fontes citadas antes de agir.",
    questionLabel: "Faça uma pergunta (em inglês ou espanhol)",
    placeholder: "Por exemplo: “Onde encontro informações sobre reuniões municipais?”",
    submit: "Perguntar",
    loading: "Consultando fontes oficiais…",
    sourcesLabel: "Fontes oficiais",
    checkedLabel: "Informação verificada em",
    retrievedLabel: "Página lida",
    sourcesUnavailable: "Não foi possível ler as páginas governamentais. Tente novamente; o diretório de serviços continua disponível.",
    timeout: "A IA demorou demais para responder. Tente novamente ou escolha Busca local acima para consultar os recursos salvos sem IA.",
    listen: "Ouvir esta resposta",
    responseLabel: "Resposta da IA de Mableton",
    languageNotice: "Este assistente responde em inglês e espanhol. Altere o idioma da página para um deles antes de perguntar.",
    staticUnavailable: "O assistente de IA está desativado nesta versão. Você ainda pode pesquisar no diretório de serviços verificados abaixo.",
    unavailable: "O assistente de IA está temporariamente indisponível. Você ainda pode pesquisar no diretório de serviços verificados abaixo.",
    rateLimited: "O assistente atingiu o limite temporário de solicitações. Tente novamente mais tarde ou pesquise no diretório.",
    suggestionsLabel: "Perguntas sugeridas",
    suggestions: [
      "Como encontro meu distrito do Conselho Municipal?",
      "Onde encontro informações sobre reuniões municipais?",
      "Como entro em contato com o governo municipal?",
      "Onde encontro informações sobre planejamento e zoneamento?",
      "Como a Secretaria Municipal ajuda os moradores?",
    ],
  },
} satisfies Record<Language, AssistantTranslation>;

type Translation = {
  [key: string]: unknown;
  brand: string;
  tagline: string;
  categoryNames: Record<ServiceCategory, string>;
  residentHelp: string;
  helperDescription: string;
  helperInputLabel: string;
  helperPlaceholder: string;
  helperSubmit: string;
  helperFootnote: string;
  helperResults: (count: number) => string;
  helperNoResults: string;
  skipToContent: string;
  homeLabel: string;
  mainNavigation: string;
  primaryNavigation: string;
  navServices: string;
  navDepartments: string;
  navUpdates: string;
  departmentsHeading: string;
  departmentsDescription: string;
  departmentSearchLabel: string;
  departmentSearchPlaceholder: string;
  departmentResultCount: (count: number) => string;
  departmentNoResults: string;
  departmentSourceNotice: string;
  departmentSource: string;
  departmentChecked: string;
  updatesHeading: string;
  updatesDescription: string;
  updatesSourceNotice: string;
  calendarTitle: string;
  calendarDescription: string;
  agendasTitle: string;
  agendasDescription: string;
  archivesTitle: string;
  archivesDescription: string;
  openOfficialPage: string;
};

type AssistantTranslation = {
  title: string;
  automatedLabel: string;
  description: string;
  disclaimer: string;
  questionLabel: string;
  placeholder: string;
  submit: string;
  loading: string;
  sourcesLabel: string;
  checkedLabel: string;
  retrievedLabel: string;
  sourcesUnavailable: string;
  timeout: string;
  listen: string;
  responseLabel: string;
  languageNotice: string;
  staticUnavailable: string;
  unavailable: string;
  rateLimited: string;
  suggestionsLabel: string;
  suggestions: string[];
};
