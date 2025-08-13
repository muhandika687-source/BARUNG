function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5gDUnFyCMb3":
        Script1();
        break;
  }
}

function Script1()
{
  var audio = document.getElementById('bgSongku');
audio.src="music.mp3";
audio.load();
audio.play();
audio.volume=0.3;
}

