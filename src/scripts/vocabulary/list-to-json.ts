import listText from "@/scripts/vocabulary/list.txt"

const listArray = listText.split("\n")

const listItems: string[] = []

for (const item of listArray) {
  const itemTrimmed = item.trim().replace(/\s+/g, " ")
  const itemTrimmedArray = itemTrimmed.split(" ")
  let word = itemTrimmedArray[0]
  const type = itemTrimmedArray[1]
  if (type === "v") {
    word = `to ${word}`
  }
  listItems.push(word)
}

Bun.write("./src/scripts/vocabulary/list.json", JSON.stringify(listItems, null, 2))
console.log("List JSON written successfully.")
