const homelist=(req, res) => {
  res.render('index', { title: ' Name:Shravika. Roll:23EG107E29' });
}
const locationInfo=(req, res) => {
  res.render('index', { title: 'Location Info' });
}
const addReview=(req, res) => {
  res.render('index', { title: 'addReview' });
}

module.exports = {
  homelist,
  locationInfo,
  addReview
}