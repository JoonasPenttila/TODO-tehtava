import fetch from "node-fetch"
import { expect } from "chai"

describe("Testing basic database functionality", () => {
  it("should get all tasks", async () => {
    const response = await fetch("http://localhost:3001/")
    const data = await response.json()
    expect(response.status).to.equal(200)
    expect(data).to.be.an("array").that.is.not.empty
    expect(data[0]).to.include.all.keys(["id", "description"])
  })

  it("should create a new task", async () => {
    const newTask = { description: "Test task" }
    const response = await fetch("http://localhost:3001/create", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task: newTask })
    })
    const data = await response.json()
    expect(response.status).to.equal(201)
    expect(data).to.include.all.keys(["id", "description"])
    expect(data.description).to.equal(newTask.description)
  })

  it("should delete task", async () => {
    // Luo ensin tehtävä
    const newTask = { description: "Temporary task to delete" }
    const createResponse = await fetch("http://localhost:3001/create", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task: newTask })
    })
    const created = await createResponse.json()

    // Poista juuri luotu tehtävä
    const deleteResponse = await fetch(`http://localhost:3001/delete/${created.id}`, {
      method: "delete"
    })
    const deleted = await deleteResponse.json()

    expect(deleteResponse.status).to.equal(200)
    expect(deleted).to.include.all.keys("id")
    expect(deleted.id).to.equal(created.id)
  })

  it("should not create a new task without description", async () => {
    const response = await fetch("http://localhost:3001/create", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task: null })
    })
    const data = await response.json()
    expect(response.status).to.equal(400)
    expect(data).to.include.all.keys("error")
  })
})
