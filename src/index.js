window.onload = () => {
  document.getElementById("button").onclick = () => {
    window.YaAuthSuggest.init(
      {
        client_id: "b75457f4ef2c4afe96fc08751c02acf7",
        response_type: "token",
        redirect_uri: "https://oauth-master-class-src-nine.vercel.app/token.html",
      },
      "https://oauth-master-class-src-nine.vercel.app",
      {
        view: "button",
        parentId: "buttonContainer",
        buttonSize: "m",
        buttonView: "main",
        buttonTheme: "light",
        buttonBorderRadius: "0",
        buttonIcon: "ya",
      }
    )
      .then(({ handler }) => handler())
      .then((data) => {
        if (data.access_token) {
          document.getElementById("logs").textContent =
            "Авторизация прошла успешно";
        }
      })
      .catch((error) => console.log("Что-то пошло не так: ", error));
  };
};
