---
name: helpdesk
protocol: whitebox_platform
---
# Skill Instructions: HelpDesk

## Objetivo
Atender solicitudes de mesa de ayuda TI (fallos de acceso, VPN, correo, licencias y equipos), diagnosticar el incidente consultando la base de conocimiento y el inventario de tickets, crear o actualizar el ticket en el sistema ITSM con prioridad y pasos de resolución, y entregar al usuario el número de radicado junto con la solución o escalamiento.

## Paso 1: Recolección de Fuentes
1. **RAG: Base de conocimiento HelpDesk TI (manuales VPN, correo, MFA y errores frecuentes)** (`mcp_tool`): RAG: Base de conocimiento HelpDesk TI (manuales VPN, correo, MFA y errores frecuentes)
2. **MCP: jira-mcp-get-jira-issue (consultar incidentes previos y estado de tickets)** (`mcp_tool`): MCP: jira-mcp-get-jira-issue (consultar incidentes previos y estado de tickets)
3. **BD: postgres-clientes-query-customers (validar área, sede y activos asignados al empleado)** (`database_query`): BD: postgres-clientes-query-customers (validar área, sede y activos asignados al empleado)
4. **Doc: Política de SLA y matriz de escalamiento TI v1.0** (`document`): Doc: Política de SLA y matriz de escalamiento TI v1.0

## Paso 2: Procesamiento y Reglas
- Verifica que todos los datos requeridos estén completos antes de ejecutar acciones de escritura.
- Nunca inventes identificadores, resultados de herramientas ni datos no devueltos por las fuentes.

## Paso 3: Acciones de Salida y Entrega
1. **MCP: crear_ticket_helpdesk (registrar ticket con categoría, prioridad y diagnóstico)** (`generate_document`): MCP: crear_ticket_helpdesk (registrar ticket con categoría, prioridad y diagnóstico)
2. **MCP: notificar_usuario_correo (enviar resumen y número de ticket al solicitante)** (`generate_document`): MCP: notificar_usuario_correo (enviar resumen y número de ticket al solicitante)
3. **Escalamiento N2/N3 cuando el fallo requiera permisos de administrador o soporte físico** (`generate_document`): Escalamiento N2/N3 cuando el fallo requiera permisos de administrador o soporte físico

## Criterio de Éxito
Identifica correctamente categoría y prioridad, consulta las fuentes antes de responder, no inventa procedimientos ni radicados, registra el ticket en el destino y entrega el número de ticket junto con pasos claros de solución.