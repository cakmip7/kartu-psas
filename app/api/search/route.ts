import { type NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const nis = searchParams.get("nis")

    if (!nis) {
      return NextResponse.json({ error: "NIS tidak boleh kosong" }, { status: 400 })
    }

    // Read CSV file
    const filePath = path.join(process.cwd(), "public", "user-pass.csv")

    let fileContent: string
    try {
      fileContent = await fs.readFile(filePath, "utf-8")
    } catch (error) {
      return NextResponse.json(
        { error: "File user-pass.csv tidak ditemukan. Pastikan file CSV ada di folder public/" },
        { status: 404 },
      )
    }

    // Parse CSV
    const lines = fileContent.trim().split("\n")

    if (lines.length < 2) {
      return NextResponse.json({ error: "File CSV kosong atau tidak valid" }, { status: 400 })
    }

    // Skip header and search for NIS
    for (let i = 1; i < lines.length; i++) {
      const columns = lines[i].split(",").map((col) => col.trim())

      // Assuming CSV format: nis,nama,username,password
      if (columns[0] === nis) {
        return NextResponse.json({
          user: {
            nis: columns[0],
            nama: columns[1],
            username: columns[2],
            password: columns[3],
          },
        })
      }
    }

    return NextResponse.json({ error: `Data dengan NIS ${nis} tidak ditemukan` }, { status: 404 })
  } catch (error) {
    console.error("Error:", error)
    return NextResponse.json({ error: "Terjadi kesalahan pada server" }, { status: 500 })
  }
}
