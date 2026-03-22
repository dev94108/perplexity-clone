// import axios from "axios";

// export async function POST(req) {
//   try {
//     const { searchInput, searchType } = await req.json();

//     if (!searchInput) {
//       return new Response(JSON.stringify({ error: "Missing searchInput" }), {
//         status: 400,
//       });
//     }

//     if (!searchType) {
//       return new Response(JSON.stringify({ error: "Missing searchType" }), {
//         status: 400,
//       });
//     }

//     // Call DuckDuckGo API
//     const apiUrl = `https://api.duckduckgo.com/?q=${encodeURIComponent(
//       searchInput
//     )}&format=json`;

//     const { data } = await axios.get(apiUrl);

//     // Build Brave-like response
//     let results = [];
//     let idx = 0;

//     if (data?.RelatedTopics) {
//       for (const item of data.RelatedTopics) {
//         if (item.Text && item.FirstURL) {
//           results.push({
//             title: item.Text,
//             url: item.FirstURL,
//             snippet: item.Text,       // Brave uses snippet instead of description
//             thumbnail: "",            // Empty placeholder for thumbnail
//             type: "search",
//             index: idx++,
//           });
//         } else if (item.Topics) {
//           for (const sub of item.Topics) {
//             if (sub.Text && sub.FirstURL) {
//               results.push({
//                 title: sub.Text,
//                 url: sub.FirstURL,
//                 snippet: sub.Text,
//                 thumbnail: "",
//                 type: "search",
//                 index: idx++,
//               });
//             }
//           }
//         }
//       }
//     }

//     // ✅ Final format exactly Brave-compatible
//     const braveLikeResponse = {
//       query: {
//         original: searchInput,
//         country: "us",
//         more_results_available: results.length > 0,
//       },
//       type: "search",
//       web: {
//         type: "search",
//         results,
//       },
//     };

//     return new Response(JSON.stringify(braveLikeResponse, null, 2), {
//       status: 200,
//       headers: { "Content-Type": "application/json" },
//     });
//   } catch (err) {
//     console.error(err);
//     return new Response(JSON.stringify({ error: "Internal Server Error" }), {
//       status: 500,
//     });
//   }
// }


import axios from "axios";
import { NextResponse } from "next/server";

export async function POST(req) {

    const { searchInput , searchType } = await req.json();
    if(!searchInput){
        return NextResponse.json({ error: "Missing searchInput" }, { status: 400 });
    }
    const result = await axios.get('https://api.search.brave.com/res/v1/web/search?q='+
      searchInput+'&count=5',{
        headers:{
            'Accept': 'application/json',
            'Accept-Encoding': 'gzip',
            'X-Subscription-Token': process.env.BRAVE_API_KEY
        }
    });
    return NextResponse.json(result.data);
}
