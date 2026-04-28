        if(input.value === "")
            {
 result.innerText = "Please select your date of birth";
return;
        }
        let input = document.querySelector("#input");
        let btn = document.querySelector("#btn");
        let result = document.querySelector("#result");

        btn.addEventListener("click" , function()
        {
        let dateofbirth = new Date(input.value);
        let todaysdate = new Date();

        let dateofbirthyear = dateofbirth.getFullYear();
        let dateofbirthmonth = dateofbirth.getMonth();
        let dateofbirthdate = dateofbirth.getDate();

        let todaysdateyear = todaysdate.getFullYear();
        let todaysdatemonth = todaysdate.getMonth();
        let todaysdatedate= todaysdate.getDate();
        
        console.log("DOB YEAR" + dateofbirthyear );
        console.log("DOB Month" +dateofbirthmonth );
        console.log("DOB Day" + dateofbirthdate );

        console.log("Today YEAR" + todaysdateyear );
        console.log("Today Month" + todaysdatemonth );
        console.log("Today Day" + todaysdatedate );

        let age = todaysdateyear - dateofbirthyear ;

        if (
    todaysdatemonth < dateofbirthmonth ||
    (todaysdatemonth === dateofbirthmonth && todaysdatedate < dateofbirthdate)
) {
    age--;
}

        console.log(" you age is" + "" + age + "" + "years old") ;

        result.innerText =" your age is" + " " + age + " " + "years old";

        });