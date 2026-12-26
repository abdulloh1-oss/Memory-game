function randomPush(value) {
  let res = [];
  for (let i = 0; i < value; i++) {
    res.push(Math.floor(Math.random() * 100) + 1);
  }

  function randomIndex(arr) {
    let res = [];
    for (let j = 0; j < arr.length; j++) {
      let index = Math.floor(Math.random() * arr.length);
      res.splice(index, 0, arr[j], arr[j]);
    }
    return res;
  }

  return randomIndex(res);
}

export { randomPush };
