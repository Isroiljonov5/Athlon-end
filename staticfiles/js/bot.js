document.querySelector(".contact_page__content__form").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const username = document.getElementById("username").value.trim() || "—";
    const phone = document.getElementById("phone").value.trim();
    const comment = document.getElementById("comment").value.trim();
    const formatted_username = username.startsWith("@") ? username : `@${username}`


    const message = `
Ism: ${name}

Telegram username: ${formatted_username}

Telefon raqam: ${phone}

Xabar: ${comment}
  `;

    const token = "8260331850:AAH6sTETjErdn7fJH1Kx2Kb2jgol3Y6RCTA";
    const chatId = "-4917861422";

    fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: "HTML"
        })
    })
        .then(res => res.json())
        .then(data => {
            if (data.ok) {
                alert("Xabar yuborildi!");
                document.querySelector(".contact_page__content__form").reset();
            } else {
                alert("Xatolik yuz berdi!");
                console.error(data);
            }
        })
        .catch(err => {
            alert("Ulanishda muammo yuz berdi.");
            console.error(err);
        });
});
