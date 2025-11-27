
        let ipr = document.querySelectorAll("input")
        let tblr = document.querySelectorAll("table")
        let btnr = document.querySelectorAll("button")
        let tarear = document.querySelector("textarea")
        let eind = -1

        let add = () => {
            let obj = {}
            for (let i = 0; i < ipr.length; i++) obj[ipr[i].name] = ipr[i].value
            obj.desc = tarear.value

            let arr = localStorage.getItem("task")
            arr = arr ? JSON.parse(arr) : []
            arr.push(obj)
            localStorage.setItem("task", JSON.stringify(arr))

            ipr.forEach(i => i.value = "")
            tarear.value = ""
            disp()
        }

        function disp() {
            let s = "<tr><th colspan='8'>Pending Tasks</th></tr><tr><th>S.No</th><th>UID</th><th>Title</th><th>Description</th><th>Deadline</th><th>Edit</th><th>Delete</th><th>Complete</th></tr>"
            let arr = JSON.parse(localStorage.getItem("task") || "[]")

            if (arr.length) {
                arr.forEach((t, i) =>
                    s += `<tr>
                        <td>${i + 1}</td><td>${t.uid}</td><td>${t.title}</td><td>${t.desc}</td><td>${t.dl}</td>
                        <td><button class='edit-btn' onclick="edit(${i})">Edit</button></td>
                        <td><button class='delete-btn' onclick="del(${i})">Delete</button></td>
                        <td><button class='cmp-btn' onclick="cmp(${i})">Done</button></td>
                    </tr>`
                )
                tblr[0].innerHTML = s
                tblr[0].border = "2"
            } else tblr[0].innerHTML = ""
        }
        disp()

        function edit(ind) {
            let arr = JSON.parse(localStorage.getItem("task"))
            ipr[0].value = arr[ind].uid
            ipr[1].value = arr[ind].title
            ipr[2].value = arr[ind].dl
            tarear.value = arr[ind].desc
            btnr[0].style.display = "none"
            btnr[1].style.display = "inline-block"
            eind = ind
        }

        function upd() {
            let arr = JSON.parse(localStorage.getItem("task"))
            let obj = {}
            for (let i = 0; i < ipr.length; i++) obj[ipr[i].name] = ipr[i].value
            obj.desc = tarear.value
            arr[eind] = obj
            localStorage.setItem("task", JSON.stringify(arr))
            disp()

            ipr.forEach(i => i.value = "")
            tarear.value = ""
            btnr[1].style.display = "none"
            btnr[0].style.display = "inline-block"
        }

        function del(ind) {
            let arr = JSON.parse(localStorage.getItem("task"))
            arr.splice(ind, 1)
            localStorage.setItem("task", JSON.stringify(arr))
            disp()
        }

        function cmp(ind) {
            let carr = JSON.parse(localStorage.getItem("cmptask") || "[]")
            let arr = JSON.parse(localStorage.getItem("task"))
            carr.push(arr[ind])
            arr.splice(ind, 1)
            localStorage.setItem("task", JSON.stringify(arr))
            localStorage.setItem("cmptask", JSON.stringify(carr))
            disp()
            cmpdisp()
        }

        function cmpdisp() {
            let s = "<tr><th colspan='4'>Completed Tasks</th><tr><th>S.No</th><th>UID</th><th>Title</th><th>Description</th></tr>"
            let arr = JSON.parse(localStorage.getItem("cmptask") || "[]")

            if (arr.length) {
                arr.forEach((t, i) => s += `<tr><td>${i+1}</td><td>${t.uid}</td><td>${t.title}</td><td>${t.desc}</td></tr>`)
                tblr[1].innerHTML = s
                tblr[1].border = "2"
            }
        }
        cmpdisp()