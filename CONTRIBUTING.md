# Guia de Contribuição - CreatorOS 🚀

Bem-vindo ao projeto! Para mantermos a qualidade do código e a estabilidade do sistema, utilizamos um fluxo de trabalho baseado no **GitFlow Simplificado**.

## 🌲 Estrutura de Branches

*   **`main`**: Reservada para código em produção. Estável e sempre funcional.
*   **`develop`**: Branch principal de desenvolvimento. Todas as novas funcionalidades são integradas aqui primeiro.
*   **`feature/*`**: Branches para novas funcionalidades (ex: `feature/auth-system`).
*   **`fix/*`**: Branches para correções de bugs (ex: `fix/header-alignment`).

## 🛠️ Como Contribuir

1.  **Sempre parta da `develop`**:
    ```bash
    git checkout develop
    git pull origin develop
    git checkout -b feature/nome-da-sua-task
    ```

2.  **Trabalhe na sua branch**: Faça commits pequenos e descritivos.

3.  **Abra um Pull Request (PR)**:
    - O PR deve ser direcionado da sua branch para a `develop`.
    - Descreva o que foi feito e anexe screenshots se houver mudanças visuais.

4.  **Code Review**:
    - Aguarde a revisão de outro desenvolvedor.
    - Se houver sugestões, faça os ajustes na mesma branch e envie o push.

5.  **Merge**:
    - Após a aprovação (Approve), a branch pode ser mergeada na `develop`.

## 📦 Commits

Utilizamos o padrão de commits descritivos:
- `feat:` para novas funcionalidades.
- `fix:` para correções.
- `docs:` para documentação.
- `style:` para formatação/estilo que não afeta a lógica.
- `refactor:` para melhorias no código sem mudar comportamento.

---
Vamos construir algo incrível! 🚀
