let mood= [3,7,9,5,8,6,10]
let days= ["MON","TUE","WED","THU","FRI","SAT","SUN"]
let count=0;
function setup() {
  createCanvas(400, 400).parent("sketch");
}

function draw() {
  background(220);
  textAlign(CENTER,CENTER);

 // 取出当前这一天的心情评分
  let currentMood = mood[count];

  // 把评分 1～10 换算成圆的直径 40～180
  let size = map(currentMood, 1, 10, 40, 180);

  noStroke();
  fill(0, 120, 200);
  circle(width / 2, height / 2, size);
  // 显示星期和评分
  fill(40);
  textSize(26);
  text(days[count], width / 2, 50);
}
  function mousePressed () 
  {count +=1;
   if (count>= mood.length)
   {
     count=0};
                            
}
