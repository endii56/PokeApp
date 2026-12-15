# Seguridad

## No publiques secretos

No confirmes nunca `.env`, contraseñas de PostgreSQL, `DATABASE_URL`, `SESSION_SECRET`, tokens, credenciales de Railway ni copias de bases de datos. Usa `.env.example` únicamente como plantilla y genera valores nuevos para cada entorno.

Si una credencial llega a Git por accidente, considérala comprometida: revócala o rótala inmediatamente y revisa también el historial del repositorio.

## Comunicar un problema

Para vulnerabilidades que puedan afectar a otras personas, utiliza una comunicación privada con la persona mantenedora del repositorio o la función de aviso privado de la plataforma donde esté alojado. No publiques credenciales ni una prueba de concepto destructiva en una incidencia pública.

Incluye, cuando sea posible, la versión afectada, pasos mínimos para reproducirlo, impacto observado y una propuesta de mitigación. No incluyas datos personales ni secretos reales.
