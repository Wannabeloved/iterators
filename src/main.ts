function main() {
  let m = [1, 2, 3, 4, 5];
  console.log("Vector created");

  let iterator = m.values();
  console.log("Iterator created");

  let mapped = iterator.map((el) => {
    console.log(`${el}`);
    return el + 1;
  });
  console.log("mapped created");

  let taken = mapped.take(3);
  console.log("taken created");

  let collected = taken.toArray();
  console.log(`collected created: ${collected}`);
}

main();
