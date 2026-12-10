# SyncStudy

Prototipo funcional del plan de negocio **SyncStudy**, una plataforma para coordinar
trabajos grupales universitarios. Trabajo práctico de Tecnología e Innovación (UADE).

**Demo en vivo:** https://syncstudy-demo.vercel.app/ 

## Qué muestra la demo
- **Cruce de agendas:** encuentra los horarios libres en común del grupo.
- **Micro-entregas:** tablero con responsable, fecha límite y estado.
- **Semáforo de riesgo:** considera días restantes, avance y parciales del grupo.
- **Reporte de contribución:** aporte de cada integrante con alerta de aporte bajo.
- **Modo claro y oscuro.**

> Los datos son simulados. En el producto real la agenda se obtiene vía OAuth 2.0
> con Google Calendar (permiso `calendar.freebusy`).

## Tecnologías
React, TypeScript, Vite, Tailwind CSS, Recharts, date-fns.

## Capturas
![Agenda](docs/agenda.png)
![Semáforo](docs/riesgo.png)
