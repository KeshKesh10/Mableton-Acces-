import departments from "../src/data/departments.json" with { type: "json" };
import officialUpdates from "../src/data/official-updates.json" with { type: "json" };
import services from "../src/data/services.json" with { type: "json" };
import { districtResource } from "../src/data/district.ts";
import { electionsResource } from "../src/data/elections.ts";
import { isOfficialSourceUrl } from "../src/lib/official-sources.ts";
import { fetchCityCalendar } from "../src/lib/city-calendar.ts";
import type { AssistantLanguage, KnowledgeRecord } from "./assistant.ts";

const residentRecords: KnowledgeRecord[] = [
  {
    id: electionsResource.id,
    title: electionsResource.name.en,
    agency: "Cobb County Elections and Voter Registration",
    description: electionsResource.description.en,
    searchText: "voting vote voter registration elections polling place absentee ballot votar votación elecciones votante inscripción electoral",
    url: electionsResource.sourceUrl,
    checkedAt: electionsResource.checkedAt,
  },
  {
    id: "resident:garbage-collection",
    title: "Garbage Collection / Recolección de basura",
    agency: "Cobb County Sustainability, Waste, and Beautification",
    description:
      "The official County Garbage Collection page says, under Unincorporated Cobb County, that the County department does not provide trash collection; private companies do. Service issues must be worked out between the resident and their garbage provider. The page lists permitted haulers and customer-service phone numbers, without endorsing them or guaranteeing availability. Residents who do not know their provider can check with their HOA or neighbors. This County guidance does not establish a City of Mableton collection program or identify an individual resident's provider. For missed pickup, direct residents to their existing provider, not an arbitrary company from the list; ask for the provider's name, not an address or account number, if more specific contact guidance is needed. This app cannot submit a missed-pickup report or dispatch a truck.",
    searchText:
      "trash garbage waste rubbish missed pickup not picked up pick up collection hauler provider basura recolección recogida recoger no recogieron residuos proveedor",
    url: "https://www.cobbcounty.gov/swb/garbage-collection",
    checkedAt: "2026-10-30",
  },
  {
    id: "resident:district",
    title: "Map of Mableton / Find My District / Mapa de Mableton / Encuentre su distrito del Concejo Municipal",
    agency: "City of Mableton",
    description:
      "The City's Find My District page provides an interactive map. Enter your home or business address in that official map to check whether it is within City limits; if it is, the map displays the City Council district number. Then use the representative list on that page to identify your Council representative. This assistant cannot look up an address or determine a resident's district; do not ask residents to submit their address in this chat. AI responses are text-only and cannot display a map image. Within Mableton Access, Get help > Guided finder has an expandable district reference image; that image is unverified reference material, not an address lookup or confirmed current boundary map. The official interactive map is linked separately.",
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
  ].filter((record) => isOfficialSourceUrl(record.url));
}

export async function getUpcomingMeetingKnowledge(
  loadCalendar = fetchCityCalendar,
): Promise<KnowledgeRecord> {
  const calendar = await loadCalendar(AbortSignal.timeout(8_000));
  const meetings = calendar.upcomingEvents.map((meeting) => ({
    title: meeting.title,
    localDateTime: new Intl.DateTimeFormat("en-US", {
      dateStyle: "full", timeStyle: "short", timeZone: "UTC",
    }).format(new Date(meeting.startsAt)),
    location: meeting.location,
    url: meeting.eventUrl,
  }));
  return {
    id: "live:upcoming-meetings",
    title: "Live City meeting schedule",
    agency: "City of Mableton CivicClerk",
    description: `Live published upcoming meetings, read ${calendar.checkedAt}. Dates and times below are City-local wall-clock times. Coverage ends ${calendar.upcomingRangeEnd}. An empty list means no upcoming records were returned in this window, not that no meeting will be held. Do not treat historical records as upcoming. Distinguish Council meetings from other boards; confirm changes on the official portal. ${JSON.stringify(meetings)}`,
    url: calendar.portalUrl,
    checkedAt: calendar.checkedAt.slice(0, 10),
  };
}
