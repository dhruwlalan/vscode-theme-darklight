#[derive(Debug)]
struct Theme<'a> {
    name: &'a str,
}

impl<'a> Theme<'a> {
    fn describe(&self) {
        println!("Theme: {}", self.name);
    }
}

fn main() {
    let theme = Theme { name: "DarkLight" };
    theme.describe();
}
