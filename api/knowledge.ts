import departments from "../src/data/departments.json" with { type: "json" };
import officialUpdates from "../src/data/official-updates.json" with { type: "json" };
import services from "../src/data/services.json" with { type: "json" };
import { districtResource } from "../src/data/district.ts";
import type { AssistantLanguage, KnowledgeRecord } from "./assistant.ts";

const residentRecords: KnowledgeRecord[] = [
  {
    id: "resident:district",
    title: "Find My District / Encuentre su distrito del Concejo Municipal",
    agency: "City of Mableton",
    description:
      "The City's Find My District page provides an interactive map. Enter your home or business address in that official map to check whether it is within City limits; if it is, the map displays the City Council district number. Then use the representative list on that page to identify your Council representative. This assistant cannot look up an address or determine a resident's district; do not ask residents to submit their address in this chat.",
    searchText:
      "City Council district representative map address boundaries find my district distrito concejo municipal mapa dirección representante límites",
    url: districtResource.sourceUrl,
    checkedAt: districtResource.checkedAt,
  },
  {
    id: "resident:contacts",
    title: "Contact City Government — Staff Directory / Contactar al gobierno municipal",
    agency: "City of Mableton",
    description:
      "The official Staff Directory lists City departments, services, and staff. Search for a person by name or title, or browse by department using the Category selector. Switch between categories and people, then open an entry for more information. Use the directory to find the appropriate City contact; these records do not include verified phone numbers, emails, or office hours.",
    searchText:
      "contact city government staff directory department phone email communicate contacto contactar comunico comunicar gobierno municipal directorio personal teléfono correo",
    url: "https://www.mableton.gov/contactus",
    checkedAt: "2026-10-29",
  },
];

export function getKnowledgeRecords(language: AssistantLanguage): KnowledgeRecord[] {
  return [
    ...residentRecords,
    ...departments.map((department) => ({
      id: `department:${department.id}`,
      title: language === "es"
        ? `${department.sourceName} / ${department.name.es}`
        : department.sourceName,
      agency: "City of Mableton",
      description: department.description.en,
      searchText: `${department.name[language]} ${department.description[language]}`,
      url: department.sourceUrl,
      checkedAt: department.checkedAt,
    })),
    ...services.map((service) => ({
      id: `service:${service.id}`,
      title: service.sourceName,
      agency: service.agency.en,
      description: `${service.description.en} ${service.instructions.en}`,
      searchText: `${service.name[language]} ${service.category}`,
      url: service.sourceUrl,
      checkedAt: service.checkedAt,
    })),
    ...officialUpdates.map((update) => ({
      id: `update:${update.id}`,
      title: language === "es"
        ? `${update.sourceName} / ${update.id === "calendar"
          ? "Calendario de reuniones y eventos municipales"
          : update.id === "agendas"
            ? "Agendas y actas de reuniones"
            : "Archivo de registros y documentos"}`
        : update.sourceName,
      agency: "City of Mableton",
      description: update.id === "calendar"
        ? "Use the official City Calendar page to look for current City meetings and community events. Separately, Mableton Access (this app, not the official City website) shows recent and upcoming CivicClerk meeting records in its own Meetings & documents tab. Do not describe that app tab as navigation on the official City website. These source records do not contain individual meeting dates."
        : update.id === "agendas"
          ? "Use the official Agenda Center to look for City board and commission agendas and minutes. Check the live page for current postings."
          : "Use the official Archive Center to look for published City records and past meeting documents. This app does not reproduce or summarize archived files.",
      searchText: update.id === "calendar"
        ? "City calendar meetings community events calendario reuniones eventos"
        : update.id === "agendas"
          ? "agendas minutes meetings agenda center agendas actas reuniones"
          : "archives records documents archivo registros documentos",
      url: update.url,
      checkedAt: update.checkedAt,
    })),
  ];
}
