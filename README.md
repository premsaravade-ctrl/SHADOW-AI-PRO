# SHADOW-AI-PRO
ndex.html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>SHADOW AI PRO</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#080d0b;color:white;font-family:Arial}
header{padding:24px;background:#101a14;text-align:center;border-bottom:1px solid #20e878}
h1{color:#20e878;letter-spacing:2px}
main{padding:18px;max-width:650px;margin:auto}
.card{background:#142019;border:1px solid #245b39;border-radius:15px;padding:18px;margin:12px 0}
button{background:#16cf67;color:#001b0b;border:0;border-radius:10px;padding:13px;font-weight:bold;width:100%;margin-top:10px}
input{width:100%;padding:14px;border-radius:10px;background:#08130c;color:white;border:1px solid #20e878}
#answer{white-space:pre-wrap;line-height:1.5}
.small{color:#a1b5a7}
</style>
</head>
<body>
<header>
<h1>SHADOW AI PRO</h1>
<p class="small">YOUR PERSONAL AI ASSISTANT</p>
</header>
<main>
<div class="card">
<h2>AI CHAT</h2>
<input id="question" placeholder="Ask anything...">
<button onclick="askAI()">ASK SHADOW AI</button>
<p id="answer">Welcome! I am Shadow AI.</p>
</div>
<div class="card">
<h2>VOICE ASSISTANT</h2>
<button onclick="voice()">🎤 SPEAK</button>
</div>
<div class="card">
<h2>IMAGE CREATOR</h2>
<p class="small">AI image generation module – connect an image API to activate.</p>
</div>
<div class="card">
<h2>CODING ASSISTANT</h2>
<p class="small">Your coding workspace.</p>
</div>
<div class="card">
<h2>CYBERSECURITY</h2>
<p class="small">Learn ethical hacking and online safety.</p>
</div>
</main>
<script>
function askAI(){
let q=document.getElementById('question').value;
document.getElementById('answer').innerText=
q ? "Your question: "+q+"\nConnect an AI API to get intelligent answers." : "Please enter a question.";
}
function voice(){
if(!('webkitSpeechRecognition' in window)){
alert("Voice recognition is not supported in this browser.");
return;
}
let r=new webkitSpeechRecognition();
r.lang='en-IN';
r.onresult=e=>{
document.getElementById('question').value=e.results[0][0].transcript;
};
r.start();
}
</script>
</body>
</html>
