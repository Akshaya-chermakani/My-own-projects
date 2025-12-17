 function generateemoji(){
   var emojis =["😀","😁","😂","🤣","😃","😄","😅","😆","😗","🥰","😘","😍","😎","😋","😊","😉","😙","😐","😑","😚","😶","🙄","🙂","🤗","😣","🤩","🤔","😥","😮","🤨","😛","😌","😴","🥱","😫","😪","😯","🤐","😐","😑","😶","🙄","😣","😏","😜","😝","🤤","😒","😓","😔","😕","🙃","😤","😟","😞","😖","🙁","😲","😰","😢","😭","😡","😱","🥵","😦","😧","🥶","😳","😨","🤯","🤯","😩","🤪","😵","🥴","😬","🤠","🥳","😇","🤧","🤭","👿","🥴","🤪","🥶","🥵","😱","🤫","🤥","💀","👻","☠"]
   var names=["Grinning Face", "Beaming Face With Smiling Eyes", "Face With Tears of Joy", "Rolling On The Floor Laughing",
        "Smiling Face With Open Mouth", "Smiling Face With Open Mouth & Eyes", "Smiling Face With Sweat",
        "Laughing Face", "Kissing Face", "Smiling Face With Hearts", "Kissing Face With Heart",
        "Heart Eyes Emoji", "Smiling Face With Sunglasses", "Face Savoring Food", "Blushing Smile",
        "Winking Face", "Kissing Face With Smiling Eyes", "Neutral Face", "Expressionless Face",
        "Kissing Face With Closed Eyes", "Face Without Mouth", "Face With Rolling Eyes", "Slightly Smiling Face",
        "Hugging Face", "Suffering Face", "Star-Struck", "Thinking Face", "Sad But Relieved Face",
        "Face With Open Mouth", "Raised Eyebrow Face", "Tongue Out Face", "Relieved Face", "Sleeping Face",
        "Yawning Emoji", "Tired Emoji", "Sleepy Emoji", "Hushed Face", "Zipper Mouth Face", "Neutral Face",
        "Expressionless Face", "Silent Face", "Rolling Eyes Face", "Disappointed Face", "Smirking Face",
        "Winking Tongue Face", "Squinting Tongue Face", "Drooling Face", "Unamused Face", "Downcast Face",
        "Pensive Face", "Confused Face", "Upside Down Face", "Face With Steam", "Worried Face",
        "Disappointed Face", "Confounded Face", "Slightly Frowning Face", "Astonished Face",
        "Anxious Face", "Crying Face", "Loudly Crying Face", "Angry Face", "Fearful Face", "Hot Face",
        "Frowning Face", "Anguished Face", "Cold Face", "Flushed Face", "Anxious Sweat", "Mind Blown",
        "Exploding Head", "Weary Face", "Zany Face", "Dizzy Face", "Woozy Face", "Grimacing Face",
        "Cowboy Face", "Party Face", "Innocent Face", "Sneezing Face", "Face With Hand Over Mouth",
        "Angry Demon", "Woozy Face", "Zany Face", "Cold Face", "Hot Face", "Screaming In Fear",
        "Shushing Face", "Lying Face", "Skull", "Ghost", "Skull & Crossbones"];
   let random = Math.floor(Math.random() * emojis.length);
   document.getElementById("output").innerHTML = emojis[random]+"<br><span style='font-size:20px;font-weight:bold'>"+names[random]+"</span>";
}