// Live lesson IDs and planned article titles in teaching order. Never derive IDs from positions.
window.Curriculum = {
  levels: ['Beginner','Intermediate','Advanced','Professional'],
  plans: {
    analysis: [
      ['da-00','da-10','Categories and quantities','da-01','Reading a pandas DataFrame','Selecting rows and columns','da-02','Checking a simple chart'],
      ['da-03','da-04','da-05','Reshaping with pivot tables','da-06','Date parsing and time zones','da-08','Sampling and selection bias'],
      ['Probability distributions','Confidence intervals','Bootstrap estimation','Hypothesis testing','Experiment design','Simpson’s paradox','da-07','Window functions'],
      ['da-90','Schema contracts','Incremental loads','Data lineage','Profiling pandas memory','Partitioning Parquet files','Reproducible reports','Dashboard alerts']
    ],
    classical: [
      ['mlc-00','mlc-10','Classification versus regression','mlc-01','Training and prediction','mlc-02','Measuring error','Underfitting and overfitting'],
      ['mlc-03','mlc-04','mlc-05','Encoding categories','mlc-06','mlc-07','Distance metrics','Preprocessing pipelines'],
      ['Least squares geometry','Gradient descent','Regularization','Bias and variance','Support vector machines','mlc-08','Gradient boosting','Probability calibration'],
      ['mlc-90','Time-aware validation','Feature stores','Model registries','Shadow deployment','Prediction drift','Delayed labels','Retraining decisions']
    ],
    deep: [
      ['dln-00','dln-10','Bias and decision boundaries','dln-01','dln-02','Learning from mistakes','Training epochs','Validation curves'],
      ['dln-03','dln-04','dln-06','Weight initialization','Dropout','Batch normalization','dln-07','dln-08'],
      ['Chain rule','dln-05','Vanishing gradients','Adam internals','Residual connections','Recurrent networks','Attention mechanisms','Representation learning'],
      ['dln-90','Memory profiling','Mixed precision','Distributed training','Experiment tracking','Quantization','Serving throughput','Training failure recovery']
    ],
    tensorflow: [
      ['tf-00','tf-10','tf-01','Indexing tensors','Shape and rank','Elementwise operations','tf-02','Eager execution'],
      ['tf-03','tf-04','tf-05','tf-06','tf-07','Validation callbacks','Custom metrics','Evaluating test data'],
      ['Tracing with tf.function','tf-08','Custom layers','Custom training steps','Nested gradients','Masking sequences','Vectorization','Distribution strategies'],
      ['tf-90','Export signatures','Serving requests','Batch scheduling','Profiling input stalls','Conversion for mobile','Quantization checks','Version rollback']
    ],
    pytorch: [
      ['pt-00','pt-10','pt-01','Tensor indexing','Dtypes and conversion','pt-02','Views and copies','Random seeds'],
      ['pt-03','pt-04','pt-05','Loss functions','Optimizers','pt-06','pt-07','Validation metrics'],
      ['Dynamic computation graphs','Gradient hooks','Custom autograd functions','pt-08','Gradient clipping','Learning rate schedules','Activation checkpointing','Vectorized transforms'],
      ['pt-90','GPU profiling','Data loader tuning','Automatic mixed precision','Distributed data parallel','Compilation','Model export','Recovery after interruption']
    ],
    vision: [
      ['cv-00','cv-10','cv-01','RGB to grayscale','Image representation in arrays','Reading image files','cv-02','Inspecting histograms'],
      ['cv-03','cv-04','Feature extraction','Geometric transforms','Data augmentation','Image classification','Transfer learning','Validation splits for images'],
      ['cv-05','cv-06','CNN architecture','ResNet','cv-07','YOLO','Vision Transformers','cv-08'],
      ['Model deployment','cv-90','Model optimization','GPU acceleration','Camera calibration','Model monitoring','Annotation quality','Edge device testing']
    ],
    language: [
      ['nlp-00','nlp-10','Characters and Unicode','Words and punctuation','nlp-01','Word frequencies','Bag of words','nlp-02'],
      ['nlp-03','nlp-04','Text classification','Sequence labeling','Language modeling','Prompt design','Retrieving passages','Search evaluation'],
      ['nlp-05','nlp-06','Positional encoding','nlp-07','nlp-08','Pretraining objectives','Low-rank adaptation','Key and value caching'],
      ['nlp-90','Retrieval augmented generation','Evaluating grounded answers','Structured outputs','Tool calling','Streaming responses','Inference batching','Monitoring model changes']
    ]
  },
  apply(course) {
    const records = new Map(course.lessons.map(l=>[l.id,l]));
    const ordered = [];
    course.units = this.plans[course.key].map((topics,i)=>{
      const level=this.levels[i];
      const start=ordered.length;
      for(const id of topics){
        if(!/^[a-z]+-\d+$/.test(id))continue;
        const lesson=records.get(id);
        if(!lesson)throw Error('Missing or repeated lesson '+id);
        records.delete(id);
        lesson.level=level;
        ordered.push(lesson);
      }
      return {level,title:level,size:ordered.length-start};
    });
    if(records.size)throw Error('Unplaced lessons '+[...records.keys()]);
    course.lessons=ordered;
  }
};


