# Painel Admin (Supervisor)

## Acesso
- Header obrigatório: `x-supervisor-password: !Q@W3e4r5t` (ou valor da env `SUPERVISOR_PASSWORD`).
- Sem sessão global; é gate único para rotas administrativas.

## Rotas
- `GET /usuarios` — lista usuários
- `POST /usuarios` — cria usuário `{ nome, role, ativo?, empresaTerceira? }`
- `GET /usuarios/:id` — detalhe
- `PUT /usuarios/:id` — atualiza
- `DELETE /usuarios/:id` — remove
- `GET /usuarios/roles` — lista roles possíveis

## Roles (futuro)
- Decorator: `@Roles('Gestão')`
- Guard: `RolesGuard`
- Header: `x-user-role: Gestão|Operacional|Terceiro`

