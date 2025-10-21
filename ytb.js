(async () => {
    let index = -1;
    // Boutons répondre aux commentaires
    let response_buttons = document.querySelectorAll("#contents > ytd-comment-thread-renderer #comment-container button[aria-label='Répondre']");
    // Conteneur des commentaires
    let response_container = document.querySelectorAll("#contents > ytd-comment-thread-renderer #comment-container");

    while (true) {
        if (index >= response_buttons.length) break;
        index++;
        response_buttons = document.querySelectorAll("#contents > ytd-comment-thread-renderer #comment-container button[aria-label='Répondre']");
        response_container = document.querySelectorAll("#contents > ytd-comment-thread-renderer #comment-container");

        // sleep 5 secondes
        await new Promise((resolve) => setTimeout(resolve, 5000)); // sleep
        response_buttons[index + index].scrollIntoView();
        response_buttons[index + index].click();

        await new Promise((resolve) => setTimeout(resolve, 1000)); // sleep
        const reply_box = response_container[index].querySelector("#reply-dialog #contenteditable-root[aria-label='Ajouter une réponse…']");
        const footer_buttons = response_container[index].querySelector("#reply-dialog #footer yt-button-shape > button[aria-label='Répondre']");

        console.log(reply_box, footer_buttons);
        if (!reply_box || !footer_buttons) 
            continue;
        reply_box.innerText = "Hello, please if you experienced sensorimotor ocd and you have advice for me contact me at nassim.amrane@gmail.com thx";
        // Valider l'input
        reply_box.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise((resolve) => setTimeout(resolve, 1000));
        // envoyez le commentaire
        footer_buttons.click();
        console.log("Répondu au commentaire à l'index : ", index);
    }
})();