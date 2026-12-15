function byCategory(category) {
  if (category === "all") {
    return () => true;
  } else {
    return function (record) {
      return record.category === category;
    };
  }
}
