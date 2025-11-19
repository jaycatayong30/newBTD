// const res = await fetch("https://api.semaphore.co/api/v4/messages", {
//       method: "POST",
//       headers: { "Content-Type": "application/x-www-form-urlencoded" },
//       body: new URLSearchParams({
//         sender: "cemd",
//         apikey: process.env.SMS ?? "",
//         number: "09517577734",
//         message: "I just sent my first priority message with Semaphore",
//       }),
//     });

//     const data = await res.json();
//     console.log(data);