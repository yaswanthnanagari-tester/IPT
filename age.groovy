import groovy.json.JsonSlurper

def json = '{"name":"Yaswanth","age":25}'

def object = new JsonSlurper().parseText(json)

println object.name
println object.age
