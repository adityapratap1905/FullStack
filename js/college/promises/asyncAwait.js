
async function getId() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(1);
        }, 1000);
    });
}

async function getDetails(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                id: id,
                name: "ABCD"
            });
        }, 1000);
    });
}

async function test() {
    let id = await getId();

    let details = await getDetails(id);

    console.log(details);
}

test();
