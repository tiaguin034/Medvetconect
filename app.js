document.addEventListener("DOMContentLoaded", () => {
  const API_URL = "https://medvetconnect.rf.gd/backend/api/usuarios.php";

  // ===== LOGIN =====
  const formLogin = document.querySelector("#formLogin");
  if (formLogin) {
    formLogin.addEventListener("submit", async (e) => {
      e.preventDefault();

      const email = document.querySelector("#loginEmail").value;
      const senha = document.querySelector("#loginSenha").value;
      const perfil = document.querySelector("#loginPerfil").value;


      try {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "login",
            email: email,
            senha: senha,
            perfil: perfil
          })
        });

        const data = await res.json();
        console.log("Login resposta:", data);

        if (data.success) {
          alert("✅ Login realizado com sucesso!");
          // Redireciona conforme perfil
          if (data.usuario.perfil === "org") {
            window.location.href = "org.html";
          } else {
            window.location.href = "tutor.html";
          }
        } else {
          alert("❌ " + data.message);
        }
      } catch (error) {
        console.error("Erro no login:", error);
        alert("Erro de conexão com o servidor");
      }
    });
  }

  // ===== CADASTRO =====
  const formCadastro = document.querySelector("#formCadastro");
  if (formCadastro) {
    formCadastro.addEventListener("submit", async (e) => {
      e.preventDefault();

      const nome = formCadastro.querySelector("input[type='text']").value;
      const email = formCadastro.querySelector("input[type='email']").value;
      const senha = formCadastro.querySelectorAll("input[type='password']")[0].value;
      const senhaConfirm = formCadastro.querySelectorAll("input[type='password']")[1].value;
      const perfil = document.querySelector("#cadPerfil").value;

      if (senha !== senhaConfirm) {
        alert("❌ As senhas não conferem!");
        return;
      }

      try {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "cadastro",
            nome: nome,
            email: email,
            senha: senha,
            perfil: perfil
          })
        });

        const data = await res.json();
        console.log("Cadastro resposta:", data);

        if (data.success) {
          alert("✅ Cadastro realizado com sucesso! Agora faça login.");
          // troca para a aba de login
          document.querySelector("#login-tab").click();
        } else {
          alert("❌ " + data.message);
        }
      } catch (error) {
        console.error("Erro no cadastro:", error);
        alert("Erro de conexão com o servidor");
      }
    });
  }
});

