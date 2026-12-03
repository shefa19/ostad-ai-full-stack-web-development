async function showName() {
  let name = await getSystemErrorName();

  console.log(name);
}

showName();
