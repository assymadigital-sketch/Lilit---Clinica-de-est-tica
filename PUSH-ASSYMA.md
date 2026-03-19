# Push só com a conta **assymadigital-sketch**

Este projeto já está com o remote apontando para o usuário correto no GitHub.

## 1. Tirar o login antigo (hiagosilva321) só do GitHub

**Windows — Gerenciador de Credenciais**

1. Win + R → `control /name Microsoft.CredentialManager`
2. **Credenciais do Windows**
3. Procure entradas **git** ou **github.com**
4. **Remover** as que forem do GitHub (vai pedir login de novo no próximo push)

## 2. Enviar o código

No PowerShell, **nesta pasta**:

```powershell
cd "c:\Users\alexm\Downloads\Index (1)"
git push -u origin main
```

- Abre o navegador: faça login com **assymadigital-sketch** e autorize.  
- **Ou** pede senha: use um **Personal Access Token** (não é a senha da conta)  
  → GitHub → **Settings → Developer settings → Personal access tokens**

## 3. Próximos commits neste projeto

```powershell
git add -A
git commit -m "sua mensagem"
git push
```

Só isso — outros repositórios no PC não são alterados por este guia; só você limpando credenciais do GitHub pode fazer todos pedirem login de novo na próxima vez.
