# Problem Statement

## The challenge

As one of Georgia's newest cities, Mableton faces the challenge of making government services, public information, and community resources accessible to its diverse population.

Residents who face language barriers, disabilities, limited digital literacy, or difficulty navigating government websites may struggle to locate and understand essential city services.

Mableton's public planning materials identify language translation, disability accommodations, technology access, and inclusive community engagement as important considerations.

Additionally, some government services are administered by the City of Mableton, while others remain the responsibility of Cobb County. This division creates the potential for confusion when residents attempt to identify the correct agency.

Our challenge is to develop a free, accessible, and multilingual digital solution that helps Mableton residents find, understand, and access verified government information regardless of language, age, disability, or technical experience.

The solution must be practical for residents to use independently and realistic for a small city staff to maintain.

## Background and public evidence

The supplied public-source list includes the City of Mableton website and Resident Resource Guide, the Mableton 2045 Comprehensive Plan, the Office of the City Clerk page, and a January 24, 2024 special-meeting packet. These sources identify official starting points for city information, resident resources, planning material, city clerk information, and a public meeting record.

**Source-access limitation:** On October 28, 2026, the four cited `mableton.gov` web pages responded with HTTP 403 to requests from the development environment. The special-meeting PDF URL was reachable, but its text was not extractable using available tools. This prototype therefore does not claim to have confirmed specific needs or service procedures from the documents. The statement above that planning materials identify particular considerations is part of the project brief supplied by the team and must be checked against the source documents before it is treated as independently verified evidence.

## Residents and barriers

The intended audience includes people who primarily speak languages other than English, older adults who prefer simple navigation, people with visual impairments or other disabilities, assistive-technology users, residents with limited digital literacy, people uncertain whether a city or county office handles an issue, and anyone looking for government information.

These are design considerations, not assumptions that all members of a group have the same needs. Potential barriers include finding a relevant page among many links, understanding government terminology, reading small text, using a mouse-only interface, or accessing information in a preferred language. The project has not yet tested the prevalence or severity of these barriers among Mableton residents.

## Why it matters

If people cannot find a reliable source or identify the responsible government organization, they may spend unnecessary time searching or fail to locate the information they need. The prototype focuses on discoverability and clear handoff to original sources; it does not resolve service delivery, agency jurisdiction, or language access by itself.

## What Mableton Access is designed to solve

The app addresses a narrow information-navigation problem: a resident may know they need city information but not know which official page is a useful place to begin. Mableton Access gathers five supplied public links in one searchable directory, groups them by topic, explains what each link points to in plain language, and lets residents choose among six interface languages. Text scaling, contrast, keyboard support, and optional speech provide additional ways to use that starting point.

The app does **not** solve the underlying city/county responsibility split, provide verified step-by-step service instructions, make government websites accessible, or guarantee that a linked page is available in the chosen language. Its purpose is to reduce the effort of finding an official next step, then hand the resident off to the source organization. The current source-page access limits mean entries are link-only until city review.

## Language selection and local context

The prototype offers English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese. This is an inclusive pilot choice, not a statistically ranked list of languages spoken by Mableton residents. Cobb County School District's public International Welcome Center and Translation & Interpretation Department pages document multilingual support for local school families and translation/interpretation services. School-district data is only nearby context; it cannot establish Mableton city language prevalence. A city pilot should ask residents which languages to prioritize and have translations reviewed by qualified people.

## Reach Every Resident

The Georgia 311 Challenge's Reach Every Resident track motivates a low-cost, mobile-friendly information access approach. Search, category labels, six-language draft interface text, keyboard operation, and links to original public resources are intended to lower navigation friction. Resident testing, professional translation review, and city confirmation remain necessary before wider use.

## Sources

See [DATA_SOURCES.md](./DATA_SOURCES.md) for URLs, access outcomes, and use in the application. This document distinguishes project assumptions and intended outcomes from verified findings; it does not report survey results, demographic statistics, or measured impact.
