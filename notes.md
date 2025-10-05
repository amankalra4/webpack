when I ran this command -> `"build": "webpack"` -> `npm run build` -> it made minified bundle like below: -> as this makes production build by default

`(()=>{"use strict";document.getElementById("button").addEventListener("click",()=>{document.getElementById("result").innerHTML="Sum of 4 & 5 is: 9"})})();`

but when I ran this command -> `"build": "webpack --mode development"` -> `npm run build` -> it did not make minified build