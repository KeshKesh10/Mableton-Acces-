import { localized as l } from "../translations/discovery.ts";
import type { LocalizedText } from "../types/service";

export const serviceCategories = [
  { id: "property", title: l("Property & Neighborhood Concerns", "Propiedades y vecindarios", "房产与社区问题", "Nhà đất và khu dân cư", "부동산 및 이웃 문제", "Imóveis e bairros"), description: l("Property upkeep and local concerns", "Mantenimiento y problemas locales", "房产维护与当地问题", "Bảo trì nhà đất và vấn đề địa phương", "부동산 관리와 지역 문제", "Manutenção e questões locais") },
  { id: "development", title: l("Building, Zoning & Development", "Construcción, zonificación y desarrollo", "建筑、分区与发展", "Xây dựng, phân vùng và phát triển", "건축, 용도지역 및 개발", "Construção, zoneamento e desenvolvimento"), description: l("Permits, planning and land use", "Permisos, planificación y uso del suelo", "许可、规划与土地使用", "Giấy phép, quy hoạch và sử dụng đất", "허가, 계획 및 토지 이용", "Licenças, planejamento e uso do solo") },
  { id: "records", title: l("City Meetings & Public Records", "Reuniones y registros públicos", "市政会议与公共记录", "Cuộc họp và hồ sơ công khai", "시 회의 및 공개 기록", "Reuniões e registros públicos"), description: l("Agendas, minutes and ordinances", "Agendas, actas y ordenanzas", "议程、会议记录与条例", "Chương trình họp, biên bản và sắc lệnh", "의제, 회의록 및 조례", "Pautas, atas e decretos") },
  { id: "parks", title: l("Parks & Recreation", "Parques y recreación", "公园与休闲", "Công viên và giải trí", "공원 및 여가", "Parques e recreação"), description: l("Explore the City's parks department", "Conozca el departamento de parques", "了解市政府公园部门", "Tìm hiểu bộ phận công viên", "시 공원 부서 알아보기", "Conheça o departamento de parques") },
  { id: "business", title: l("Local Business & Economic Development", "Negocios y desarrollo económico", "本地商业与经济发展", "Doanh nghiệp và phát triển kinh tế", "지역 사업 및 경제 개발", "Negócios e desenvolvimento econômico"), description: l("Business support and investment", "Apoyo empresarial e inversión", "商业支持与投资", "Hỗ trợ doanh nghiệp và đầu tư", "사업 지원 및 투자", "Apoio empresarial e investimento") },
  { id: "government", title: l("City Government & General Information", "Gobierno e información general", "市政府与一般信息", "Chính quyền và thông tin chung", "시 정부 및 일반 정보", "Governo e informações gerais"), description: l("City information and Council districts", "Información municipal y distritos", "市政信息与议会选区", "Thông tin Thành phố và khu Hội đồng", "시 정보 및 시의회 선거구", "Informações da Cidade e distritos") },
] as const;

export type CivicCategory = (typeof serviceCategories)[number]["id"];
export interface ServiceIntent {
  id: string;
  category: CivicCategory;
  question: LocalizedText;
  terms: LocalizedText;
  resources: string[];
  unresolved?: boolean;
}

export const serviceIntents: ServiceIntent[] = [
  { id: "voting", category: "government", resources: ["resident:elections"],
    question: l("How do I register to vote or find my polling place?", "¿Cómo me inscribo para votar o encuentro mi lugar de votación?", "如何登记投票或查找投票地点？", "Làm sao đăng ký cử tri hoặc tìm địa điểm bỏ phiếu?", "유권자 등록이나 투표소 확인은 어떻게 하나요?", "Como me cadastro para votar ou encontro meu local de votação?"),
    terms: l("voting|vote|voter|election|elections|register to vote|registration|polling place|polling location|absentee ballot|sample ballot", "votar|voto|votación|votante|elecciones|elección|inscripción electoral|lugar de votación|boleta|papeleta", "投票|选举|选民|登记投票|投票地点|选票", "bầu cử|cử tri|bỏ phiếu|đăng ký cử tri|địa điểm bỏ phiếu", "투표|선거|유권자|투표소|유권자 등록", "votar|voto|votação|eleições|eleição|eleitoral|local de votação|cadastro eleitoral") },
  { id: "property", category: "property", resources: ["department:code-enforcement"],
    question: l("I'm concerned about a neglected property.", "Me preocupa una propiedad abandonada.", "我担心一处无人维护的房产。", "Tôi lo về nhà đất bị bỏ hoang.", "방치된 부동산이 걱정됩니다.", "Estou preocupado com um imóvel abandonado."),
    terms: l("abandoned property|abandoned house|neglected house|neglected property|overgrown|code enforcement|property maintenance", "propiedad abandonada|casa abandonada|descuidada|maleza|cumplimiento de códigos", "废弃房屋|无人维护|杂草|法规执法", "nhà bỏ hoang|đất bỏ hoang|bị bỏ hoang|cỏ dại|thực thi quy định", "방치된|빈집|잡초|규정 집행", "imóvel abandonado|casa abandonada|terreno abandonado|mato|fiscalização") },
  { id: "streetlight", category: "property", resources: [], unresolved: true,
    question: l("Who handles a broken streetlight?", "¿Quién atiende una farola averiada?", "路灯坏了由谁处理？", "Ai xử lý đèn đường bị hỏng?", "고장 난 가로등은 누가 담당하나요?", "Quem cuida de uma lâmpada de rua quebrada?"),
    terms: l("streetlight|street light|broken lamp|light pole", "farola|alumbrado público|luz de la calle", "路灯|街灯", "đèn đường", "가로등", "iluminação pública|poste de luz|lâmpada de rua") },
  { id: "zoning", category: "development", resources: ["department:community-development"],
    question: l("Where do I find zoning information?", "¿Dónde encuentro información de zonificación?", "在哪里查找分区信息？", "Tìm thông tin phân vùng ở đâu?", "용도지역 정보는 어디에 있나요?", "Onde encontro informações de zoneamento?"),
    terms: l("zoning|land use|planning|rezoning", "zonificación|uso del suelo|planificación", "分区|规划|土地使用", "phân vùng|quy hoạch", "용도지역|도시 계획", "zoneamento|uso do solo|planejamento") },
  { id: "permits", category: "development", resources: ["department:community-development"],
    question: l("Where can I learn about building permits?", "¿Dónde consulto permisos de construcción?", "在哪里了解建筑许可？", "Tìm hiểu giấy phép xây dựng ở đâu?", "건축 허가는 어디서 알아보나요?", "Onde posso saber sobre alvarás de construção?"),
    terms: l("building permit|permits|construction|renovation|business license", "permiso|construcción|licencia comercial", "建筑许可|施工|营业执照", "giấy phép|xây dựng", "건축|허가|사업 면허", "alvará|licença|construção") },
  { id: "comprehensive-plan", category: "development", resources: ["service:comprehensive-plan"],
    question: l("Where can I read the City's comprehensive plan?", "¿Dónde leo el plan integral de la Ciudad?", "在哪里阅读市政府综合规划？", "Đọc quy hoạch tổng thể của Thành phố ở đâu?", "시 종합 계획은 어디서 읽나요?", "Onde posso ler o plano abrangente da Cidade?"),
    terms: l("comprehensive plan|2045", "plan integral|2045", "综合规划|2045", "quy hoạch tổng thể|2045", "종합 계획|2045", "plano abrangente|2045") },
  { id: "meetings", category: "records", resources: ["update:calendar", "update:agendas"],
    question: l("When is the next City Council meeting?", "¿Cuándo es la próxima reunión del Concejo?", "下一次市议会会议是什么时候？", "Khi nào Hội đồng Thành phố họp tiếp?", "다음 시의회 회의는 언제인가요?", "Quando será a próxima reunião do Conselho?"),
    terms: l("council meeting|meetings|council discussed|agendas|minutes|calendar", "reunión|reuniones|concejo|actas|calendario|agenda", "会议|议程|会议记录|日历", "cuộc họp|hội đồng thành phố họp|biên bản|lịch họp", "회의|의제|회의록|일정", "reunião|reuniões|conselho|atas|calendário") },
  { id: "records", category: "records", resources: ["department:city-clerk", "update:archives"],
    question: l("I need help finding City records.", "Necesito encontrar registros municipales.", "我需要查找市政记录。", "Tôi cần tìm hồ sơ Thành phố.", "시 기록을 찾고 싶습니다.", "Preciso encontrar registros da Cidade."),
    terms: l("public records|city records|open records|archives|city clerk", "registros|archivo|secretaría municipal|documentos públicos", "公开记录|市政记录|档案|书记官", "hồ sơ|lưu trữ|thư ký", "공개 기록|기록|서기", "registros|arquivo|secretaria municipal") },
  { id: "ordinances", category: "records", resources: ["department:city-clerk"],
    question: l("How do I find City ordinances?", "¿Cómo encuentro las ordenanzas municipales?", "如何查找市政条例？", "Tìm sắc lệnh Thành phố thế nào?", "시 조례는 어떻게 찾나요?", "Como encontro decretos municipais?"),
    terms: l("ordinances|ordinance|municipal code|city laws", "ordenanzas|ordenanza|leyes municipales", "条例|市政法规", "sắc lệnh|quy định thành phố", "조례|시 법규", "decretos|decreto|lei municipal") },
  { id: "parks", category: "parks", resources: ["department:parks-recreation"],
    question: l("Where can I learn about park programs?", "¿Dónde consulto programas de parques?", "在哪里了解公园活动？", "Tìm chương trình công viên ở đâu?", "공원 프로그램은 어디서 알아보나요?", "Onde encontro programas de parques?"),
    terms: l("parks|park|recreation|playground", "parques|parque|recreación", "公园|休闲", "công viên|giải trí", "공원|여가", "parques|parque|recreação") },
  { id: "business", category: "business", resources: ["department:economic-development"],
    question: l("Where can a local business find support?", "¿Dónde encuentra apoyo un negocio local?", "本地企业在哪里获得支持？", "Doanh nghiệp địa phương tìm hỗ trợ ở đâu?", "지역 사업 지원은 어디서 받나요?", "Onde uma empresa local pode obter apoio?"),
    terms: l("business support|local business|economic development|investment|small business", "negocio|empresa|desarrollo económico|inversión", "企业|商业|经济发展|投资", "doanh nghiệp|kinh tế|đầu tư", "기업|사업 지원|경제 개발|투자", "negócio|empresa|desenvolvimento econômico|investimento") },
  { id: "district", category: "government", resources: ["resident:district"],
    question: l("How do I find my Council district?", "¿Cómo encuentro mi distrito del Concejo?", "如何查找我的市议会选区？", "Tìm khu vực Hội đồng của tôi thế nào?", "제 시의회 선거구는 어떻게 찾나요?", "Como encontro meu distrito do Conselho?"),
    terms: l("district|representative|council map", "distrito|representante|mapa del concejo", "选区|代表|议会地图", "khu vực hội đồng|đại diện", "선거구|의원", "distrito|representante") },
  { id: "government", category: "government", resources: ["department:city-manager", "service:city-website"],
    question: l("Where can I learn about City government?", "¿Dónde encuentro información del gobierno municipal?", "在哪里了解市政府？", "Tìm hiểu chính quyền Thành phố ở đâu?", "시 정부에 대해 어디서 알아보나요?", "Onde encontro informações do governo municipal?"),
    terms: l("city government|city manager|city administration", "gobierno municipal|administrador municipal", "市政府|市经理", "chính quyền|quản lý thành phố", "시 정부|시 관리자", "governo municipal|administrador municipal") },
];
