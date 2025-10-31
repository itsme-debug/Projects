    const links = document.querySelector('.Links')
    const menu = document.querySelector('.menu')
    let clicked = true;
    menu.addEventListener('click',() => {
      const visible = links.getAttribute("data-visible")
        console.log(visible)
        if(visible === "false"){
            links.setAttribute("data-visible", true)
        } else {
            links.setAttribute("data-visible",false)
        }
        
    })

    // infinite scroll 
     
    
     scrolling()
    function scrolling (){

        const inner_scroller = document.querySelector('.inner-scroller')
        const items = Array.from(inner_scroller.children)
        items.forEach(item => {
            const duplicate = item.cloneNode(true);
            inner_scroller.appendChild(duplicate)
        })
    }

   