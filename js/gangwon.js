document.addEventListener("DOMContentLoaded", ()=> {

    //fade 슬라이드
    const $slide_a = document.querySelectorAll("#slide a");//NodeList
    const $total = $slide_a.length;
    let i = 0;

    const fading = ()=> {
        $slide_a.forEach( el=> el.style.opacity = 0 );
        $slide_a[i].style.opacity = 1;
        i = ( i + 1 ) % 3;
        console.log(i);
    }

    setInterval( fading, 2800);


    //(공지사항/ 갤러리) 탭키로 전환하기 
    const $nogel_btn = document.querySelectorAll('#nogel button');  //Nodelist
    const $notice = document.getElementById('notice');   //DivElement
    const $gallery = document.getElementById('gallery');   //DivElement

            $nogel_btn.forEach( ( i , j)=> {
                i.addEventListener('click' , ()=> {
                    $nogel_btn.forEach( ii=> ii.classList.remove('active'));
                    i.classList.add('active')
                    
                    if (j === 0) {
                        $notice.style.display = 'block';
                        $gallery.style.display =  'none';
                    }
                    else {
                         $notice.style.display = 'none';
                         $gallery.style.display =  'flex';
                    }
                });
            });
    

                //공지사항 팝업모달

                const $notice_a = document.querySelectorAll('#notice a'); //Nodelist
                const $popup = document.getElementById('popup');
                const $popup_btn = document.querySelector('#popup button');
               
                $notice_a.forEach( i => {
                    i.addEventListener('click' , ()=> {
                        $popup.style.display = "block";
                    });
                });

                   $popup_btn.addEventListener('click', ()=> {
                        $popup.style.display = "none";
                   });
                   //웹 접근성 향상
                document.addEventListener('keyup' , e => {
                    if (e.key === "Escape")  $popup.style.display = "none";
                });


                
                const $logo = document.querySelector("header h1 a");

                $logo.addEventListener("click", ()=> {
                    if ($logo.style.opacity === "0.3") {
                        $logo.style.opacity = "1";
                    }   
                    else {
                        $logo.style.opacity = "0.3";
                }
                });


                // 모든 슬라이드 안의 a 태그 선택
                const slideLinks = document.querySelectorAll("#slide a");

                 slideLinks.forEach(link => {
                // 클릭 이벤트
                link.addEventListener("click", function(event) {
                event.preventDefault(); // 링크 이동 막기
                const img = this.querySelector("img"); // a 태그 안의 img 선택
                alert(img.alt); // alt 속성 내용 alert
        });
    });


               //이거는 아님
              /*   const sl_a = document.querySelectorAll('#slide a');            


                sl_a.forEach ( i => {
                    i.addEventListener('click' , ()=> {
                        const txt = i.children.src;
                        alert( txt);
                    });
                }); */ //이거는 아님 

                

    /*         const slideImgs = document.querySelectorAll("#slide img");

            // 각 이미지 클릭 이벤트 등록
            slideImgs.forEach(img => {
            img.addEventListener("click", (event) => {
            event.preventDefault();   // a 링크 이동 방지
            alert(img.alt);          // alt 텍스트 표시
        });
    });

 */

/* 
         const slideArea = document.querySelector("#slide");

         // 이벤트 위임 사용: 클릭한 실제 img 확인
        slideArea.addEventListener("click", (event) => {
        event.preventDefault(); // a 링크 이동 방지

        // 클릭한 요소가 img인지 확인
        if(event.target.tagName === "IMG") {
            alert(event.target.alt); // 클릭한 이미지 alt
        }
    }); */

            
            // 배너 a 태그 선택
            const bannerLink = document.querySelector("#banner a");

            // 클릭 이벤트 등록
            bannerLink.addEventListener("click", (event) => {
            event.preventDefault();               // 링크 이동 방지
            const img = bannerLink.querySelector("img");
            alert(img.alt);                       // alt 텍스트 alert
        });

            //이미지 클릭시 src.
            const $quick_a = document.querySelector('#quick a');
	        $quick_a.addEventListener('click' , () => {
		    const x = $quick_a.querySelector('img').src;
		    alert( x ); //~~~~/images/q  

         });	
            
            //footer영역 클릭 시에 aqua 색상으로 변경.
            const footerr = document.querySelector("footer");

            // 클릭 이벤트 등록
            let j=0;
            footerr.addEventListener("click", () => {
            j++;
            // 클릭 시 배경색 변경
            if ( j === 1 ) 
                 footerr.style.background = "aqua"; 

            else {
                j=0; footerr.style.background = "#ddd"; 
            }
        });





        



});///////////////js end...............  