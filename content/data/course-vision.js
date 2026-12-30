window.DataCourses = window.DataCourses || [];
window.DataCourses.push({
  "key": "vision",
  "name": "Computer Vision",
  "icon": "◩",
  "title": "Computer Vision",
  "summary": "Turn pixels into measurements, build spatial filters and train a small image classifier. Then test where a detector or segmentation mask gets an image wrong.",
  "units": [
    {
      "title": "Images and spatial filters",
      "level": "Beginner",
      "size": 4
    },
    {
      "title": "Learning and localizing objects",
      "level": "Applied",
      "size": 4
    }
  ],
  "library": "NumPy & PyTorch",
  "docs": "https://docs.pytorch.org/tutorials/beginner/blitz/cifar10_tutorial.html",
  "lessons": [
    {
      "id": "cv-01",
      "title": "Pixels, color and channels",
      "goal": "Read an RGB image as a grid of numbers.",
      "intro": "A grayscale pixel is one intensity. An RGB pixel holds red, green and blue intensities. In an eight-bit image, each channel ranges from 0 to 255. Equal channel values produce gray.",
      "mechanism": "A color image often arrives as height × width × channels. Access the row before the column. Convert integer values to floating point before scaling to [0,1]. A batch of PyTorch images usually puts channels before height and width.",
      "example": "image=[[(255,0,0),(0,255,0)],[(0,0,255),(64,64,64)]]\nprint(image[1][0])\nprint([round(c/255,3) for c in image[1][1]])",
      "trace": "Row one, column zero holds blue. The gray pixel has three equal channels of about 0.251.",
      "task": "Return the normalized RGB values as a list of floats for a three-channel pixel.",
      "starter": "def normalize(rgb):\n    pass",
      "hint": "Divide each channel by 255.",
      "answer": "def normalize(rgb):\n    return [c/255 for c in rgb]",
      "tests": "normalize((0,0,0)) == [0,0,0]\nnormalize((255,0,255)) == [1,0,1]\nnormalize((51,102,204)) == [0.2,0.4,0.8]",
      "question": "Which shape describes a 20-pixel-wide, 10-pixel-high image in HWC order?",
      "options": [
        "(10,20,3)",
        "(20,10,3)",
        "(3,20,10)"
      ],
      "why": "Height comes first, followed by width and the three color channels.",
      "native": "import numpy as np\nimport matplotlib.pyplot as plt\nimg=np.array([[[255,0,0],[0,255,0]],[[0,0,255],[64,64,64]]],dtype=np.uint8)\nx=img.astype(np.float32)/255\nprint(x.shape,x.transpose(2,0,1).shape)\nplt.imshow(x,interpolation='nearest')\nplt.show()",
      "stretch": "Swap red and blue. Which pixels change and why does gray stay gray?"
    },
    {
      "id": "cv-02",
      "title": "Cropping and resizing",
      "goal": "Keep image coordinates aligned with a region of interest.",
      "intro": "A crop selects a rectangle. Its left and top boundaries are included and its right and bottom boundaries are excluded in Python slices. Coordinates are often written (x,y), while arrays use [y,x].",
      "mechanism": "Resizing changes the sampling grid. Nearest-neighbor selects one source value. Bilinear interpolation blends neighbors. For discrete label IDs, blending can create classes that never existed.",
      "example": "img=[[10*r+c for c in range(5)] for r in range(4)]\nprint([row[1:4] for row in img[1:3]])",
      "trace": "The crop has two rows and three columns. Its top left value is 11 and its final value is 23.",
      "task": "Return the rectangular crop for valid bounds (left,top,right,bottom) from a nested list.",
      "starter": "def crop(img,l,t,r,b):\n    pass",
      "hint": "Slice rows first and then columns.",
      "answer": "def crop(img,l,t,r,b):\n    return [row[l:r] for row in img[t:b]]",
      "tests": "crop([[1,2],[3,4]],1,0,2,2) == [[2],[4]]\ncrop([[1,2]],0,0,2,1) == [[1,2]]\ncrop([[1]],0,0,1,0) == []",
      "question": "Which method safely resizes a mask containing class IDs?",
      "options": [
        "Nearest-neighbor",
        "Averaging class numbers",
        "Adding adjacent IDs"
      ],
      "why": "A chosen source ID stays a valid class.",
      "native": "import torch\nimport torch.nn.functional as F\nimg=torch.arange(20.).reshape(4,5)\npatch=img[1:3,1:4]\nprint(patch)\nprint(F.interpolate(patch[None,None],size=(4,6),mode='nearest')[0,0])",
      "stretch": "Resize the crop to a square. What happens to the proportions of a circle?"
    },
    {
      "id": "cv-03",
      "title": "Smoothing and noise",
      "goal": "Predict how averaging affects isolated pixels.",
      "intro": "A spatial filter combines nearby pixels. A box blur gives each pixel in a window equal weight. A single bright spike is spread across neighboring outputs.",
      "mechanism": "Slide a 3 × 3 window and divide its sum by nine. Decide how to handle edges. Valid filtering omits incomplete windows. Padding invents a border and changes the answer near the frame.",
      "example": "patch=[[0,0,0],[0,180,0],[0,0,0]]\nprint(sum(map(sum,patch))/9)",
      "trace": "One bright value becomes 20 at the center. An equally bright constant patch would stay constant.",
      "task": "Return the arithmetic mean of all entries in a nonempty rectangular patch.",
      "starter": "def box_mean(patch):\n    pass",
      "hint": "Divide the total by the number of cells.",
      "answer": "def box_mean(patch):\n    return sum(map(sum,patch))/(len(patch)*len(patch[0]))",
      "tests": "box_mean([[8]]) == 8\nbox_mean([[0,0],[0,8]]) == 2\nabs(box_mean([[1,2,3],[4,5,6]]) - (3.5)) < 1e-6",
      "question": "Why do thin lines fade under a box blur?",
      "options": [
        "Dark neighbors lower their average",
        "The kernel always outputs zero",
        "Every pixel becomes brighter"
      ],
      "why": "A thin line occupies only a fraction of the window.",
      "native": "import torch\nimport torch.nn.functional as F\nx=torch.zeros(1,1,5,5)\nx[0,0,2,2]=180\nprint(F.avg_pool2d(x,3,stride=1)[0,0])",
      "stretch": "Compare the mean with the median on a window with a single bright impulse."
    },
    {
      "id": "cv-04",
      "title": "Edges and directional filters",
      "goal": "Find a brightness transition using signed weights.",
      "intro": "A boundary produces a rapid change in intensity. Subtracting the left neighbor from the right detects change across columns. Such a filter responds strongly to vertical edges.",
      "mechanism": "A horizontal Sobel derivative uses weights [−1,0,1] on the first and last rows and twice those weights in the middle. Flat regions cancel. The sign indicates the direction of change.",
      "example": "p=[[2,2,8],[2,2,8],[2,2,8]]\nprint(sum(w*(r[2]-r[0]) for w,r in zip([1,2,1],p)))",
      "trace": "The right side exceeds the left by six. Three rows contribute 6 + 12 + 6 = 24.",
      "task": "Return the signed horizontal Sobel response of a 3 by 3 patch.",
      "starter": "def sobel(p):\n    pass",
      "hint": "Use the rightmost minus the leftmost value in each row, with weights 1,2,1.",
      "answer": "def sobel(p):\n    return sum(w*(r[2]-r[0]) for w,r in zip([1,2,1],p))",
      "tests": "sobel([[2,2,8]]*3) == 24\nsobel([[3,3,3]]*3) == 0\nsobel([[5,0,0],[1,0,0],[1,0,0]]) == -8",
      "question": "What happens if the dark and bright sides swap?",
      "options": [
        "The sign reverses",
        "The response is always zero",
        "The filter rotates"
      ],
      "why": "Swapping the sides negates the weighted difference.",
      "native": "import torch\nimport torch.nn.functional as F\nx=torch.tensor([[2.,2.,8.]]*3)\nk=torch.tensor([[-1.,0.,1.],[-2.,0.,2.],[-1.,0.,1.]])\nprint(F.conv2d(x[None,None],k[None,None]).item())",
      "stretch": "Transpose the kernel and find a patch where the new response is stronger."
    },
    {
      "id": "cv-05",
      "title": "Convolutional feature maps",
      "goal": "Compute the size and cost of a learned image filter.",
      "intro": "A CNN learns kernel weights from data. Each output channel has its own filter spanning all input channels in a standard convolution. The filter is reused at every spatial position.",
      "mechanism": "For dilation one, output width is floor((width + 2 × padding − kernel) / stride) + 1. Height follows the same rule. Larger strides visit fewer locations and may skip small details.",
      "example": "side,k,p,s=8,3,1,2\nprint((side+2*p-k)//s+1)\nprint((3*k*k+1)*4)",
      "trace": "An 8 by 8 RGB input produces four 4 by 4 maps with four filters. The layer has 112 learned values including biases.",
      "task": "Return the output side for a valid square convolution with positive stride, symmetric padding and dilation one.",
      "starter": "def side(n,k,p,s):\n    pass",
      "hint": "Count how many complete strides fit and include the first position.",
      "answer": "def side(n,k,p,s):\n    return (n+2*p-k)//s+1",
      "tests": "side(8,3,1,2) == 4\nside(7,3,0,1) == 5\nside(5,5,0,1) == 1",
      "question": "What increases parameter count with kernel and channel counts fixed?",
      "options": [
        "Adding a bias per filter",
        "Doubling image width",
        "Increasing the stride"
      ],
      "why": "Spatial reuse keeps the same weights across all locations.",
      "native": "import torch\nfrom torch import nn\nlayer=nn.Conv2d(3,4,3,padding=1,stride=2)\nout=layer(torch.zeros(1,3,8,8))\nprint(out.shape,sum(p.numel() for p in layer.parameters()))\nassert out.shape==(1,4,4,4)",
      "stretch": "Compare stride one and two. Which changes more, the number of parameters or the activations?"
    },
    {
      "id": "cv-06",
      "title": "Pooling and image classification",
      "goal": "Turn spatial features into one score per class.",
      "intro": "A classifier predicts a label for the whole image. Local pooling summarizes a neighborhood. Global average pooling reduces each entire feature map to one number. A linear layer can then combine those numbers into class scores.",
      "mechanism": "Maximum pooling emphasizes whether a feature appears anywhere. Average pooling gives stronger scores to widespread responses. Both discard some location information. Choose a method based on what the class depends on.",
      "example": "maps=[[[8,0],[0,0]],[[3,3],[3,3]]]\nfor a in maps:\n    flat=sum(a,[])\n    print(max(flat),sum(flat)/len(flat))",
      "trace": "The isolated feature wins by maximum, 8 against 3. The distributed feature wins by average, 3 against 2.",
      "task": "Return the maximum of each flattened, nonempty feature map in input order.",
      "starter": "def pool(maps):\n    pass",
      "hint": "Reduce each map separately.",
      "answer": "def pool(maps):\n    return [max(a) for a in maps]",
      "tests": "pool([]) == []\npool([[8,0],[3,3]]) == [8,3]\npool([[-5,-2]]) == [-2]",
      "question": "Which information does global averaging discard?",
      "options": [
        "The exact location of a response",
        "The number of channels",
        "Every nonzero value"
      ],
      "why": "Rearranging entries within a map leaves its average unchanged.",
      "native": "import torch\nx=torch.tensor([[[[8.,0.],[0.,0.]],[[3.,3.],[3.,3.]]]])\nprint(x.amax(dim=(2,3)),x.mean(dim=(2,3)))",
      "stretch": "Move the 8 to a different corner. What would an object detector need to retain?"
    },
    {
      "id": "cv-07",
      "title": "Object detection and box overlap",
      "goal": "Measure how well a predicted box fits its target.",
      "intro": "Detection predicts a category and a location for each object. Intersection over union divides shared area by area covered by either box. The range is zero to one for positive-area boxes.",
      "mechanism": "For each axis, subtract the larger start from the smaller end. Clamp negative lengths to zero. Multiply the two lengths. Subtract the overlap once when computing the union.",
      "example": "a,b,shared=16,16,8\nprint(shared/(a+b-shared))",
      "trace": "Half of each square overlaps, but only one third of the combined area is shared.",
      "task": "Return IoU for positive-area boxes (left,top,right,bottom) in continuous coordinates.",
      "starter": "def iou(a,b):\n    pass",
      "hint": "Find overlap width and height separately before computing the union.",
      "answer": "def iou(a,b):\n    w=max(0,min(a[2],b[2])-max(a[0],b[0]))\n    h=max(0,min(a[3],b[3])-max(a[1],b[1]))\n    area=lambda x:(x[2]-x[0])*(x[3]-x[1])\n    return w*h/(area(a)+area(b)-w*h)",
      "tests": "abs(iou((0,0,4,4),(2,0,6,4)) - (0.33333333)) < 1e-6\niou((1,1,3,3),(1,1,3,3)) == 1\niou((0,0,2,2),(3,0,5,2)) == 0",
      "question": "Can high class confidence guarantee accurate localization?",
      "options": [
        "No, a box may be misplaced",
        "Yes, the measures are identical",
        "Only for square boxes"
      ],
      "why": "Classification and localization are separate predictions.",
      "native": "import numpy as np\na=np.array([0,0,4,4])\nb=np.array([2,0,6,4])\nsize=np.maximum(0,np.minimum(a[2:],b[2:])-np.maximum(a[:2],b[:2]))\ninter=size.prod()\nprint(inter/(np.prod(a[2:]-a[:2])+np.prod(b[2:]-b[:2])-inter))",
      "stretch": "Compare moving a small box and a large box by the same distance."
    },
    {
      "id": "cv-08",
      "title": "Segmentation and mask quality",
      "goal": "Evaluate which pixels belong to an object.",
      "intro": "Semantic segmentation assigns a category to each pixel. Thresholding a foreground probability map produces a binary mask. A high threshold may cut off uncertain boundary pixels, while a low threshold may include background.",
      "mechanism": "The Dice score is twice the true positive count divided by the sum of predicted and actual foreground counts. Define the empty case explicitly. Inspect false positives and missed pixels separately.",
      "example": "truth={1,2,3,4}\npred={2,3,4,5}\nprint(2*len(truth & pred)/(len(truth)+len(pred)))",
      "trace": "Three pixels overlap. Both masks contain four pixels, giving Dice 0.75.",
      "task": "Return Dice for two sets of foreground pixel indices. Count two empty masks as a match.",
      "starter": "def dice(a,b):\n    pass",
      "hint": "Check the denominator before dividing.",
      "answer": "def dice(a,b):\n    return 2*len(a & b)/(len(a)+len(b)) if a or b else 1",
      "tests": "dice(set(),set()) == 1\nabs(dice({1,2},{2,3}) - (0.5)) < 1e-6\ndice({1},{2}) == 0",
      "question": "Why can plain pixel accuracy be misleading?",
      "options": [
        "Background can dominate the image",
        "Every object fills the frame",
        "Dice ignores missed objects"
      ],
      "why": "Predicting only background can look accurate while missing every object.",
      "native": "import numpy as np\np=np.array([[.1,.6,.2],[.2,.9,.7],[.1,.4,.1]])\ntruth=np.array([[0,1,0],[0,1,0],[0,1,0]],dtype=bool)\npred=p>=.5\nprint(pred,2*(truth & pred).sum()/(truth.sum()+pred.sum()))",
      "stretch": "Compare cutoffs of 0.4 and 0.8. Which errors change?"
    }
  ],
  "packages": "NumPy, Matplotlib and PyTorch",
  "nextCourse": "language"
});
