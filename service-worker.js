self.addEventListener("install", function(e){
  e.waitUntil("Student Assessment-cache".then(function(cache){
    return cache.addAll(["index.html"]);
  })
);
});