let canvas = document.getElementById('canvas')
let wpx = window.innerWidth/200
canvas.height = 100 * wpx
canvas.width = 150 * wpx
let player_position = 'forest'
let cnvs = canvas.getContext('2d')
let buttons = document.getElementById('buttons')
let rooms = {
    forest: {
        name: 'Forest',
        sides:{
            left: 'park'
        },
        background: 'red',
        world: [
            {
                name: 'sign',
                contain: {
                    value: {
                        img: 'images/forest_sign.png'
                    }
                },
                position: [75*wpx,50*wpx],
                size: [10*wpx,20*wpx]
            },
            {
                name: 'sign2',
                contain: {
                    value: {
                        img: 'images/park_sign.png'
                    }
                },
                position: [10*wpx,10*wpx],
                size: [10*wpx,20*wpx]
            }
        ]
    },
    park: {
        name: 'Park',
        sides:{
            front: 'lake',
            right: 'forest',
        },
        background: 'green',
        world: [
            {
                name: 'sign',
                contain: {
                    value: {
                        img: 'images/park_sign.png'
                    }
                },
                position: [10*wpx,50*wpx],
                size: [10*wpx,20*wpx]
            }
        ]
    },
    lake: {
        name: 'Lake',
        sides:{
            back: 'park'
        },
        background: 'blue',
        world: [
            {
                name: 'sign',
                contain: {
                    value: {
                        img: 'images/forest_sign.png'
                    }
                },
                position: [75*wpx,50*wpx],
                size: [10*wpx,20*wpx]
            },
            {
                name: 'sign2',
                contain: {
                    value: {
                        img: 'images/park_sign.png'
                    }
                },
                position: [10*wpx,10*wpx],
                size: [10*wpx,20*wpx]
            }
        ]
    },
}
function nextLocation(location){
    cnvs.fillStyle = rooms[location].background
    cnvs.fillRect(0,0, canvas.width, canvas.height)
    for(let thing in rooms[location].world){
        console.log(thing)
        let img = new Image()
        img.src = rooms[location].world[thing].contain.value.img
        img.onload = function(){
            cnvs.drawImage(img,rooms[location].world[thing].position[0]-rooms[location].world[thing].size[0]/2,rooms[location].world[thing].position[1]-rooms[location].world[thing].size[1]/2,rooms[location].world[thing].size[0],rooms[location].world[thing].size[1])
        }
        
    }
    for(let side_btn in rooms[location].sides){
            buttonAdd(side_btn, rooms[location].sides[side_btn])
    }
}
function clearFrame(){
    buttons.innerHTML = []
}
function buttonAdd(btn_name, btn_to){
        let new_btn = document.createElement('button')
        new_btn.innerHTML = `${btn_name}(${btn_to})`
        new_btn.id = btn_to
        buttons.appendChild(new_btn)
        new_btn.addEventListener('click',(e)=>{
            player_position = e.target.id
            clearFrame()
            nextLocation(player_position)
        })
}
nextLocation(player_position)
