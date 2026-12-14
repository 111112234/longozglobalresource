// let inputs = document.querySelectorAll("imput")
// document.querySelector("button").AddEventListener("click", function(){
// 	if(inputs[2].value == inputs[3].value){
// 		alert("Hello "+inputs[0].value+" your username is "+inputs[1].value "And your Passeord is "+inputs[2].value)
// 		document.getElementById("error").innerHTML= ""; 
// 	}else{
// 		document.getElementById("error").innerText= "Password does not match";
// 		inputs[2].value = "";
// 		inputs[3].value = "";
// 	}
// })

// JQUERY CODE

inputs = $("input");

$("button").click(function(){
	alert("Hello "+inputs[0].value+" your username is "+inputs[1].value "And your Passeord is "+inputs[2].value)
});

$(".btn").click(function(){
	$(".form").css({
		backroundColor: "brown",
		Padding: "10px",
		width: "50%"
	});
	$(".form").slideToggle();
}) 