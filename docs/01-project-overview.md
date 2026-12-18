# 01. Project overview

Miaansh Aviation is a public aviation website with a single-administrator CMS. Visitors browse services, photographs and articles, submit travel enquiries and opt into newsletter storage. The administrator manages published content, website settings and customer follow-up.

| Application | Main responsibility |
| --- | --- |
| [Client](../client/README.md) | React pages, dynamic routes, public forms and metadata |
| [Admin](../admin/README.md) | Authenticated editing, publication, media selection and customer records |
| [Server](../server/README.md) | Express API, sessions, validation, MongoDB persistence and local media storage |

The two browser applications use the same versioned API. MongoDB holds the relationships between editorial records and media. The server resolves Media IDs for public display. Publishing a service or article makes it eligible for its shared detail template.

Start with the [root README](../README.md) and [acceptance tracker](18-task-tracker.md) for setup, verification status and outstanding approvals. Use the [architecture](04-system-architecture.md) and [API guide](07-api-documentation.md) for implementation details.
