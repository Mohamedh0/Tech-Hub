(()=>{
  const {register,fmt,grid,flow}=VisualLessons;
  const {pair,gray,rgb,boxes}=VisionDiagrams;
  register("cv-01",
    "Mix a pixel",
    "An RGB display adds light from three channels. Red and green at full intensity produce yellow. Adding blue gradually turns the yellow toward white. The hexadecimal representation groups each pair of digits into a channel, so #FF8200 represents red 255, green 130 and blue 0.",
    "An image can have three channels stored in a different order. Verify the expected order before displaying a result or feeding it to a model.",
    [["Red",0,255,220,5],["Green",0,255,100,5],["Blue",0,255,40,5]],
    "Make pure cyan by combining full green and blue with no red.",
    (r,g,b)=>[rgb(r,g,b),{Hex:'#'+[r,g,b].map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase(),'Normalized RGB':[r,g,b].map(x=>fmt(x/255)).join(' · ')},'The fourth swatch combines the first three. '+(r===g&&g===b?'Equal intensities produce gray.':'Each channel can change independently.'),!r&&g===255&&b===255]);

  register("cv-02",
    "Frame a region of interest",
    "The source is eight pixels wide and eight high. The crop is four by four. Starting at x = 3, y = 1 selects columns 3 through 6 and rows 1 through 4. Displaying the crop at the same size as the original magnifies its cells without adding any detail.",
    "A crop beginning at column 3 ends before column 7. Using 6 as the exclusive end would remove the final column.",
    [["Left column",0,4,0],["Top row",0,4,2]],
    "Fit all sixteen orange pixels into the crop.",
    (x,y)=>{
     const pixel=(r,c)=>r>=1&&r<5&&c>=3&&c<7?'#f5953a':(r+c)%2?'#31486e':'#526887';
     const count=(4-Math.abs(x-3))*(4-Math.abs(y-1));
     const frame='<rect x="'+(18+x*20.75)+'" y="'+(8+y*20.75)+'" width="83" height="83" stroke="#fff" stroke-width="3" fill="none"/>';
     return [pair('Source · 8 × 8','Crop · 4 × 4',8,pixel,(r,c)=>pixel(y+Math.floor(r/2),x+Math.floor(c/2)),frame),{'Orange cells':count,'Coverage %':100*count/16},'Array slice · image['+y+':'+(y+4)+', '+x+':'+(x+4)+']. The right panel shows a nearest-neighbor enlargement.',count===16];
    });

  register("cv-03",
    "Blur an isolated light",
    "A single bright pixel lies at the center of a dark image. With a width-three filter, nine windows contain the bright point. Each output is one ninth as bright as the original. The total intensity is preserved here because the entire spread fits within the image.",
    "Near an edge, padding and clipping can change the total intensity. This example uses zero padding with the impulse centered.",
    [["Kernel radius",0,2,0],["Center intensity",90,250,180,10]],
    "Spread the light to nine cells with an intensity of 20 each.",
    (r,v)=>{
     const k=2*r+1,area=k*k;
     return [pair('Input','Box blur',7,(i,j)=>gray(i===3&&j===3?v:0),(i,j)=>gray(Math.abs(i-3)<=r&&Math.abs(j-3)<=r?v/area:0)),{'Kernel':k+' × '+k,'Lit cells':area,Peak:v/area},'Each output receives '+v+' ÷ '+area+' when its window covers the center.',area===9&&v===180];
    });

  register("cv-04",
    "Measure edge direction",
    "A sharp vertical boundary separates two constant regions. The horizontal Sobel filter subtracts the left column from the right and gives the middle row double weight. Reversing the two intensities flips the sign without changing the strength.",
    "Unsigned eight-bit arithmetic cannot represent a negative gradient. Cast to a signed or floating type before computing the difference.",
    [["Left brightness",0,240,40,20],["Right brightness",0,240,200,20]],
    "Create a falling edge with a signed response of −400.",
    (l,r)=>{
     const g=4*(r-l);
     return [pair('Intensity','Edge magnitude',8,(_,c)=>gray(c<4?l:r),(_,c)=>gray(c===3||c===4?Math.abs(r-l):0)),{'Signed response':g,Magnitude:Math.abs(g)},'The two bright response columns mark overlapping windows that cross the edge. Display intensity is divided by four. '+(g<0?'Brightness falls to the right.':g?'Brightness rises to the right.':'There is no boundary.'),g===-400];
    });

  register("cv-05",
    "Map a convolution window",
    "A 3 × 3 filter scans a 7 × 7 image without padding. Stride one yields five positions along each axis. Stride two starts at 0, 2 and 4. Each output cell summarizes one patch of the input. The highlighted patch corresponds to the last output column on the first row.",
    "A large stride may leave some edge pixels unvisited. Check the last starting index before assuming that every input contributes.",
    [["Stride",1,3,1],["Kernel width",2,4,3]],
    "Create a 3 × 3 output with a kernel that touches the right edge and covers nine pixels.",
    (s,k)=>{
     const m=Math.floor((7-k)/s)+1,last=(m-1)*s;
     return [grid(7,7,(r,c)=>r<k&&c>=last&&c<last+k,()=> '·')+flow(['Kernel',k+' × '+k],['Stride',s],['Map',m+' × '+m]),{'Output cells':m*m,'Unused edge':7-last-k},'The highlighted window starts at column '+last+'. Its last included column is '+(last+k-1)+'.',k===3&&m===3&&last+k===7];
    });

  register("cv-06",
    "Compare max and average pooling",
    "Imagine a filter looking for scratches. One image contains a strong local mark. Another contains a weak repeated texture. Global maximum pooling favors the strongest location. Global averaging also considers how many locations responded.",
    "A single noisy spike can dominate a maximum. A small real object can disappear into an average. Inspect real examples of the features your decision depends on.",
    [["Active cells in A",1,16,8],["Peak in A",1,10,6]],
    "Make A beat B by maximum but lose by average.",
    (n,v)=>{
     const m=n*v/16;
     return [pair('Feature A','Feature B',4,(r,c)=>gray(r*4+c<n?v*25:0),()=>gray(75)),{'Max A':v,'Mean A':m,'B max and mean':3},'A spreads '+n*v+' units over 16 locations. B has a constant value of 3.',v>3&&m<3];
    });

  register("cv-07",
    "Align a detection box",
    "A true square and a predicted square each have area 16. Move the prediction one unit right and the intersection becomes 12. The union is 16 + 16 − 12 = 20. Their IoU is 0.6. The dashed outline lets you distinguish the prediction when the boxes overlap.",
    "Compute both boxes in the same coordinate system. Undo resizing and letterbox padding before comparing a network prediction to labels on the original image.",
    [["Right shift",0,5,2],["Down shift",0,2,1]],
    "Achieve IoU of 0.6 without moving the prediction down.",
    (x,y)=>{
     const a=Math.max(0,4-x)*(4-y);
     return [boxes(x,y),{Intersection:a,Union:32-a,IoU:a/(32-a)},'Shared width is '+Math.max(0,4-x)+' and shared height is '+(4-y)+'. The dark region counts only once in the union.',a===12&&y===0];
    });

  register("cv-08",
    "Inspect pixel-level errors",
    "The reference mask contains nine object pixels. The predicted map has a confident center, a weaker boundary, one uncertain corner and one background distraction. The score threshold controls which of these enter the prediction. Compare the mask visually with Dice rather than relying on the score alone.",
    "Here the distraction has a higher score than one real pixel. A single threshold cannot separate them perfectly. Changing the model or using spatial context may be necessary.",
    [["Foreground cutoff",0.1,0.9,0.4,0.1]],
    "Keep all nine foreground pixels with just one false positive.",
    t=>{
     let tp=0,fp=0;
     const actual=(r,c)=>r>=2&&r<=4&&c>=2&&c<=4;
     const predicted=(r,c)=>{
     const a=actual(r,c),p=a?(r===2&&c===2 ? .3 : r===3&&c===3 ? .9 : .6):r===1&&c===3 ? .4 : .1;
     if(p>=t){if(a)tp++;else fp++}
     return p>=t?(a?'#0b9485':'#ef8742'):a?'#cd4169':'#213453';
     };
     const view=pair('Truth','Prediction errors',7,(r,c)=>actual(r,c)?'#0b9485':'#213453',predicted);
     return [view,{'Correct foreground':tp,'False positives':fp,'Missed':9-tp,Dice:2*tp/(9+tp+fp)},'Teal is correct foreground. Orange is extra foreground. Pink marks a missed pixel. Only scores at least '+t+' are included.',tp===9&&fp===1];
    });
})();


