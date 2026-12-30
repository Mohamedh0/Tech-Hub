window.LessonDepth = window.LessonDepth || {};
Object.assign(window.LessonDepth, {
  "cv-01": {
    "terms": [["Channel","One component of each pixel, such as its red value."],["sRGB","A common color encoding for photographs and displays with a nonlinear mapping between codes and light."]],
    "guide": "Choose a square of the image and identify its row and column. At that location read three values. A pixel [255,128,0] sends the maximum code to red, about half the range to green and none to blue. Normalizing by 255 expresses the same codes on a smaller scale. It does not rearrange channels or correct for how the display produces light.",
    "title": "Average light in the right color space",
    "theory": "Common sRGB image codes are nonlinear. An encoded value of 0.5 represents much less than half the physical light of white. For light-based blending, decode the channels to linear light, combine them, then encode for display. On the upper branch of the sRGB encoding curve, a linear intensity L maps to 1.055 × L^(1/2.4) − 0.055. Near black the standard uses a separate linear branch.",
    "question": "Mix ideal black and white equally in linear light. Using the upper branch above, what is the nearest eight-bit sRGB code for the result?",
    "result": 188,
    "reason": "The average linear intensity is 0.5. Encoding gives about 0.7354. Multiplying by 255 gives 187.52, which rounds to 188. Averaging the two original codes would instead give about 128 and a darker visible blend.",
    "program": "light=(0+1)/2\nencoded=1.055*light**(1/2.4)-.055\nprint('Encoded',encoded)\nanswer=round(255*encoded)\nprint(answer)"
  },
  "cv-02": {
    "terms": [["Interpolation","Estimating a value at a location between existing sample positions."],["Letterboxing","Fitting an image inside a target rectangle while preserving proportions and padding unused space."]],
    "guide": "Draw the rectangle before writing the crop. From x = 2 to x = 6, the included columns are 2, 3, 4 and 5. If the top is 1 and the bottom is 4, the result has three rows and four columns. A point at (3,2) in the original is now (1,1). Subtracting the crop origin is the first step in keeping labels aligned.",
    "title": "Undo letterboxing before measuring a detection",
    "theory": "A detector may accept a fixed square input while the camera produces a wide image. Letterboxing applies a common scale and fills unused space with padding. Record the exact scale and offsets used by preprocessing. Map a predicted coordinate back by subtracting the padding on that axis and dividing by the scale. Clip the resulting box to the original image boundaries. Rounding during resize can make the true offsets differ by one pixel.",
    "question": "An 800 × 400 image is fitted into 640 × 640 with centered padding. A predicted box starts at y = 240 on the padded image. What is its original top coordinate?",
    "result": 100,
    "reason": "The scale is 640/800 = 0.8. The image becomes 640 × 320. The remaining 320 pixels give 160 above and 160 below. Subtracting 160 from 240 leaves 80 resized pixels. Dividing by 0.8 restores 100.",
    "program": "scale=min(640/800,640/400)\ntop=(640-400*scale)/2\nanswer=(240-top)/scale\nprint(answer)"
  },
  "cv-03": {
    "terms": [["Kernel","A small array of coefficients applied to each local patch."],["Padding","Values supplied outside the image when a filter reaches an edge."]],
    "guide": "Imagine measuring one patch of a wall under uneven lighting. A single bright reading could be noise or part of a real edge. A mean filter gives every nearby sample an equal vote. A Gaussian filter gives greater weight to samples near the center. A median filter sorts the neighborhood and selects its middle value, making it useful for isolated extreme readings.",
    "title": "Exploit a separable kernel",
    "theory": "A two-dimensional kernel is separable if each coefficient is a vertical weight times a horizontal weight. You can run the horizontal filter on every row and then the vertical filter on the intermediate image. For a width-k square kernel, direct filtering uses k² contributions per interior pixel, while two passes use about 2k. This comparison counts arithmetic. The extra intermediate reads and writes can affect actual runtime.",
    "question": "For a separable 9 × 9 filter, how many coefficient multiplications per interior output pixel are saved in the two-pass method? Ignore border costs.",
    "result": 63,
    "reason": "The direct calculation uses 81 multiplications. A horizontal pass costs nine per pixel and the vertical pass another nine. Subtracting 18 from 81 saves 63. The shortcut requires a separable kernel and compatible boundary handling.",
    "program": "k=9\ndirect=k*k\nseparable=2*k\nprint('Arithmetic ratio',direct/separable)\nanswer=direct-separable\nprint(answer)"
  },
  "cv-04": {
    "terms": [["Gradient direction","The direction of the strongest local increase in intensity."],["Magnitude","The length of a vector, which measures edge strength here."]],
    "guide": "Put two filters on the same image patch. One compares right against left and the other bottom against top. Record both signed responses. A vertical border changes mainly as you move horizontally, so its horizontal response is strongest. In a flat patch both responses are near zero. A diagonal transition usually activates both.",
    "title": "Separate edge magnitude from orientation",
    "theory": "Treat the responses Gx and Gy as coordinates of a gradient vector. Its length measures how sharply intensity changes. The angle from atan2(Gy,Gx) points toward increasing brightness. The edge itself is perpendicular to that direction. A thinning step can compare the magnitude with its neighbors along the gradient and retain local peaks. With image rows increasing downward, interpret angles in the correct coordinate system.",
    "question": "Two derivative filters produce Gx = −6 and Gy = 8. What is the Euclidean gradient magnitude?",
    "result": 10,
    "reason": "Square and add the responses to obtain 36 + 64. The square root gives 10. Reversing the contrast flips both signs but leaves this strength unchanged. The direction, however, reverses.",
    "program": "from math import hypot,atan2,degrees\ngx,gy=-6,8\nprint('Gradient angle',round(degrees(atan2(gy,gx)),2))\nanswer=hypot(gx,gy)\nprint(answer)"
  },
  "cv-05": {
    "terms": [["Feature map","The grid of responses produced as one learned filter moves across the input."],["Pointwise convolution","A 1 × 1 filter that combines channels at the same spatial position."]],
    "guide": "Imagine one filter placed on an RGB image. At each location it reads a small patch from all three channels, multiplies the values by its learned coefficients and sums the results. One filter gives one feature map. Sixteen filters give sixteen maps. The depth of the input determines how many values each filter must read, while the stride determines how often it is applied.",
    "title": "Factor a convolution into spatial and channel mixing",
    "ref": "https://docs.pytorch.org/docs/stable/generated/torch.nn.Conv2d.html",
    "theory": "A standard convolution learns a different spatial kernel for each input-output channel pair. A depthwise convolution with multiplier one first filters each input channel independently. A pointwise 1 × 1 convolution then combines the resulting channels. This reduces parameter count but restricts how spatial filtering and channel mixing interact. Hardware utilization and memory traffic determine whether a smaller parameter count also improves latency.",
    "question": "With 8 input channels, 16 output channels and 3 × 3 kernels, how many weights does depthwise plus pointwise convolution use? Exclude biases.",
    "result": 200,
    "reason": "Depthwise filtering needs 8 × 9 = 72. The pointwise layer adds 8 × 16 = 128. A standard kernel would use 8 × 16 × 9 = 1,152. The two-stage operation saves weights while imposing a factorized structure.",
    "program": "inputs,outputs,k=8,16,3\nprint('Standard',inputs*outputs*k*k)\nanswer=inputs*k*k+inputs*outputs\nprint(answer)"
  },
  "cv-06": {
    "terms": [["Pooling","Summarizing responses within a region by a statistic such as an average or maximum."],["Class score","A number representing the model’s support for one possible label."]],
    "guide": "Consider a feature map as a small image whose values measure one learned pattern. A strong local response might identify a wheel or a texture. Averaging the map gives one summary number. Repeat across channels to get a feature vector. A final linear layer learns which summaries support each class and which provide evidence against it.",
    "title": "Recover spatial contributions to a class score",
    "theory": "When global average pooling feeds a linear classifier, you can exchange the order of the spatial average and the weighted channel sum. At every location multiply each channel by its class-specific weight and add across channels. The average of this contribution map plus the bias equals the class logit. This identity makes the score inspectable. It does not prove that a highlighted region causes the prediction.",
    "question": "One channel has values [2,4] and another [1,3] at two locations. Their class weights are 2 and −1 with bias 0.5. What is the class logit after global averaging?",
    "result": 4.5,
    "reason": "Pooled values are 3 and 2. The score is 2 × 3 − 2 + 0.5. Equivalently, local contributions are 3 and 5, whose mean is 4 before adding bias. The equivalence depends on applying a linear head after averaging.",
    "program": "from statistics import mean\na,b=[2,4],[1,3]\nlocal=[2*x-y for x,y in zip(a,b)]\nprint('Contributions',local)\nanswer=mean(local)+.5\nprint(answer)"
  },
  "cv-07": {
    "terms": [["Bounding box","A rectangle specifying the estimated location and extent of an object."],["IoU","Intersection over union, the fraction of the combined area shared by both regions."]],
    "guide": "An object detector can draw several rectangles around the same bicycle. Each rectangle has coordinates, a proposed class and a confidence. First compare the rectangle to a labeled object to measure localization. Then compare nearby predictions with one another to check for duplicates. These are two different uses of overlap, and their thresholds need not match.",
    "title": "Trace non-maximum suppression",
    "theory": "For one class, keep the highest-scoring box and suppress lower-scoring boxes whose IoU with it exceeds the threshold. Repeat using only the surviving candidates. Suppression is greedy. An already suppressed box never removes another candidate. In crowded scenes two real objects may overlap heavily, so aggressive suppression can reduce recall. Evaluate duplicate errors and missed neighboring objects separately.",
    "question": "Scores descend A, B, C. IoU(A,B) = 0.8, IoU(A,C) = 0.2 and IoU(B,C) = 0.7. How many boxes survive greedy suppression at threshold 0.5?",
    "result": 2,
    "reason": "A survives and removes B. C overlaps A by only 0.2 and stays. B’s overlap with C is irrelevant because B was already removed. A simultaneous rule that suppresses any box overlapping a higher-scoring one would produce a different answer.",
    "program": "boxes=['A','B','C']\niou={('A','B'):.8,('A','C'):.2,('B','C'):.7}\nkept=[]\nfor b in boxes:\n    if all(iou[a,b]<=.5 for a in kept): kept.append(b)\nprint(kept)\nanswer=len(kept)\nprint(answer)"
  },
  "cv-08": {
    "terms": [["Mask","A grid assigning a label or membership indicator to each pixel."],["Foreground","The pixels belonging to the object or class currently being evaluated."]],
    "guide": "Overlay a predicted mask on the labeled mask. Count the pixels where both indicate foreground. Then count extra predicted foreground and missed true foreground separately. A false positive extends a region too far. A false negative cuts away a real part. Two masks with the same score can show very different failures, such as a missing thin structure or an extra background island.",
    "title": "Relate Dice to IoU and choose an averaging rule",
    "theory": "For one pair of masks, write intersection size as I and union size as U. Adding the sizes of the two masks counts the intersection twice, giving U + I. Dice is therefore 2I/(U + I), or 2J/(1 + J) when IoU is J. This nonlinear conversion applies to each pair. Converting an average IoU need not give the average Dice. Pooling all pixels also gives large objects more influence.",
    "question": "Two images have foreground IoUs of 1 and 0.25. What is the mean of their individual Dice scores?",
    "result": 0.7,
    "reason": "The perfect mask gives Dice 1. The second gives 0.5/1.25 = 0.4. Their mean is 0.7. Converting the mean IoU of 0.625 directly gives about 0.769, which answers a different question.",
    "program": "from statistics import mean\ndef dice(j): return 2*j/(1+j)\nvalues=[1,.25]\nprint('Convert after averaging',dice(mean(values)))\nanswer=mean(dice(j) for j in values)\nprint(answer)"
  }
});
