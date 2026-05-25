fn main() {
    let m = vec![1, 2, 3, 4, 5];
    println!("Vector created");

    let iterator = m.iter();
    println!("Iterator created");

    let mapped = iterator.map(|el| {
        println!("{el}");
        *el + 1
    });
    println!("mapped created");

    let taken = mapped.take(3);
    println!("taken created");

    let collected: Vec<i32> = taken.collect();
    println!("collected created: {collected:?}");
}
