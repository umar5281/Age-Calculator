const userInput = document.getElementById('date');
        const result = document.getElementById('result');

        function Calculate(){
            birthdate = new Date(userInput.value);

            let y1 = birthdate.getFullYear();
            let m1 = birthdate.getMonth() + 1 ;
            let d1 = birthdate.getDate();
            

            let current = new Date();

            let y2 = current.getFullYear();
            let m2 = current.getMonth() + 1;
            let d2 = current.getDate();

            let y3,m3,d3;

            y3 = y2 - y1;

            if(m2 >= m1){
                m3 = m2 - m1;
            }else{
                y3--;
                m3 = 12 + m2 - m1;
            }
            if(d2 >= d1){
                d3 = d2 - d1;
            }else{
                m3--;
                d3 = getDay(y1,m1) + d2 - d1;
            }
            if(m3 < 0){
                y3--;
                m3 = 11;
            }
            result.innerHTML = `You are ${y3} years, ${m3} months and ${d3} days old`
        
        }
        function getDay(year,month){
            return new Date(year,month,0).getDate();
        }
        
