const strategies = {
  uppercase: (str) => str.toUpperCase(),
  lowercase: (str) => str.toLowerCase(),
};
function transform(str, strategy) { return strategies[strategy](str); }
module.exports = transform;