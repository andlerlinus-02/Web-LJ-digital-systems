import os
import sys
from pathlib import Path
from google import genai
from google.genai import types

def generate_variant_2():
    output_dir = Path(r"d:\Projekte\Landing Page Linus\assets")
    output_dir.mkdir(parents=True, exist_ok=True)
    output_path = output_dir / "hero-background-variant2.jpg"

    client = genai.Client()

    prompt = (
        "High-end corporate commercial photography of a website handover ceremony for a website landing page hero banner (16:9 aspect ratio). "
        "Two young creative tech agency founders (man and woman in late 20s, casual blazer and modern minimalist outfit) and a middle-aged master craftsman "
        "(in his late 40s to 50, proud, friendly smile, clean work overalls with carpenter measuring tape) standing side by side in a bright modern workshop studio. "
        "The founders are presenting an illuminated sleek tablet showing a responsive web design with modern craftsman branding. "
        "Warm, inviting handshake and genuine collaborative laughter between founder and craftsman. "
        "Composition: The three people are positioned on the center-right. The left 40% of the widescreen frame features an airy, bright, clean background "
        "with subtle industrial glass windows and natural daylight, providing ideal empty copy space for dark or light headline text. "
        "Cinematic lighting, crisp 8k resolution, authentic textures, shallow depth of field, award-winning editorial advertising photo."
    )

    print("Generating variant 2 with gemini-nano-banana-2.1...")
    response = client.models.generate_content(
        model="gemini-nano-banana-2.1",
        contents=prompt,
        config=types.GenerateContentConfig(
            response_modalities=["IMAGE"],
            image_config=types.ImageConfig(
                aspect_ratio="16:9"
            )
        )
    )

    image_saved = False
    for candidate in response.candidates:
        for part in candidate.content.parts:
            if part.inline_data:
                data = part.inline_data.data
                with open(output_path, "wb") as f:
                    f.write(data)
                print(f"Successfully saved image to: {output_path} ({len(data)} bytes)")
                image_saved = True
                break
        if image_saved:
            break

    if not image_saved:
        print("No inline image returned.")
        sys.exit(1)

if __name__ == "__main__":
    generate_variant_2()
