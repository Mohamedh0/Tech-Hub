// Shared by the offline reader and notebook export. Links are optional further reading.
(() => {
  const docs = {
    py:['Python documentation','https://docs.python.org/3/'],
    swe:['Software Engineering Body of Knowledge','https://www.computer.org/education/bodies-of-knowledge/software-engineering'],
    da:['pandas user guide','https://pandas.pydata.org/docs/user_guide/'],
    mlc:['scikit-learn user guide','https://scikit-learn.org/stable/user_guide.html'],
    dln:['PyTorch fundamentals','https://docs.pytorch.org/tutorials/beginner/basics/intro.html'],
    tf:['TensorFlow guide','https://www.tensorflow.org/guide'],
    pt:['PyTorch tutorials','https://docs.pytorch.org/tutorials/'],
    cv:['OpenCV image processing','https://docs.opencv.org/4.x/d2/d96/tutorial_py_table_of_contents_imgproc.html'],
    nlp:['Hugging Face LLM course','https://huggingface.co/learn/llm-course/chapter1/1']
  };
  const specific = {
    'da-06':['Merging tables and missing keys','https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html'],
    'da-07':['Rolling window boundaries','https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.rolling.html'],
    'pt-02':['Tensor shapes and strides','https://docs.pytorch.org/docs/stable/generated/torch.Tensor.view.html'],
    'pt-05':['Registering submodules','https://docs.pytorch.org/docs/stable/generated/torch.nn.ModuleList.html'],
    'pt-07':['Evaluation and gradient modes','https://docs.pytorch.org/docs/stable/notes/autograd.html'],
    'dln-07':['Convolution parameters','https://docs.pytorch.org/docs/stable/generated/torch.nn.Conv2d.html'],
    'swe-04':['Scrum Guide','https://scrumguides.org/scrum-guide.html'],
    'swe-16':['Semantic versioning','https://semver.org/'],
    'da-00':['Python numeric literals','https://docs.python.org/3/reference/lexical_analysis.html'],
    'da-02':['Duplicate handling','https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.drop_duplicates.html'],
    'mlc-04':['Logistic regression','https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html'],
    'mlc-05':['Nearest neighbors','https://scikit-learn.org/stable/modules/neighbors.html'],
    'mlc-07':['Cross-validation','https://scikit-learn.org/stable/modules/cross_validation.html'],
    'mlc-08':['K-means','https://scikit-learn.org/stable/modules/generated/sklearn.cluster.KMeans.html'],
    'dln-01':['LSTM input shapes','https://docs.pytorch.org/docs/main/generated/torch.nn.LSTM.html'],
    'dln-04':['Cross-entropy','https://docs.pytorch.org/docs/stable/generated/torch.nn.modules.loss.CrossEntropyLoss.html'],
    'dln-05':['Automatic differentiation','https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html'],
    'nlp-03':['TF-IDF vectorizer','https://scikit-learn.org/stable/modules/generated/sklearn.feature_extraction.text.TfidfVectorizer.html'],
    'nlp-04':['Cosine similarity','https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html'],
    'nlp-05':['Attention Is All You Need','https://arxiv.org/abs/1706.03762'],
    'nlp-07':['Perplexity','https://huggingface.co/docs/transformers/perplexity'],
    'cv-03':['Image smoothing','https://docs.opencv.org/4.x/d4/d13/tutorial_py_filtering.html']
  };
  const modules='tutorial/introduction tutorial/introduction library/stdtypes tutorial/controlflow tutorial/datastructures tutorial/controlflow tutorial/controlflow tutorial/datastructures tutorial/datastructures howto/sorting library/copy tutorial/errors library/pathlib tutorial/modules library/json library/decimal tutorial/classes library/dataclasses library/typing library/unittest tutorial/controlflow library/itertools library/functools library/re library/contextlib library/functools library/timeit reference/datamodel library/asyncio-task library/asyncio-sync library/asyncio-exceptions library/asyncio-task'.split(' ');
  for(const id of Object.keys(window.LessonArticles)){
    const [prefix,n]=id.split('-');
    const source=specific[id] || docs[prefix];
    if(!source)continue;
    const [label,url]=source;
    const link=prefix==='py' && modules[Number(n)-1]?url+modules[Number(n)-1]+'.html':url;
    const note=['pt','tf','dln','nlp','mlc'].includes(prefix)
      ? 'Training scores, random samples and timings can vary across versions and devices. Check shapes, formulas and trends before comparing exact values.\n\n':'';
    window.LessonArticles[id]+='\n\n### Further reading\n\n'+note+'['+label+']('+link+')\n';
  }
})();