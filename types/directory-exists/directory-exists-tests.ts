import directoryExists = require("directory-exists");

// Test Promise-based API
directoryExists("./some-path").then((exists) => {
    exists; // $ExpectType boolean
});

const promiseResult: Promise<boolean> = directoryExists("/absolute/path");

// Test callback-based API
directoryExists("./some-path", (error, exists) => {
    error; // $ExpectType null
    exists; // $ExpectType boolean
});

// Test void return type for callback version
const voidResult: void = directoryExists("./test", (error, exists) => {
    console.log(exists);
});

// Test sync API
const existsSync: boolean = directoryExists.sync("./some-path");
const existsSync2: boolean = directoryExists.sync("/absolute/path");

// Test with various path strings
directoryExists("relative/path");
directoryExists("../parent/path");
directoryExists("/root/path");
directoryExists("C:\\Windows\\Path");
directoryExists(".");
directoryExists("..");

// Test sync with various paths
directoryExists.sync("relative/path");
directoryExists.sync("/root/path");
directoryExists.sync(".");

// Test async/await
async function testAsync() {
    const exists: boolean = await directoryExists("./path");
    return exists;
}

// Test callback with inline function
directoryExists("./path", function(err, exists) {
    err; // $ExpectType null
    exists; // $ExpectType boolean
});
