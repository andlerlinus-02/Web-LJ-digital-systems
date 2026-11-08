import os
import sys
from pathlib import Path
from google import genai
from google.genai import types

def generate_hero_image():
    output_dir = Path(r"d:\Projekte\Landing Page Linus\assets")
    output_dir.mkdir(parents=True, exist_ok=True)
    output_path = output_dir / "hero-background.jpg"

    client = genai.Client()

    prompt = (
        "Cinematic commercial editorial photography for a landing page hero background (16:9 aspect ratio). "
        "On the right half of the frame, two young startup founders (a man and a woman in their late 20s, "
        "wearing modern smart-casual clothes, friendly, dynamic tech agency founders) are standing together with a "
        "sympathetic, middle-aged artisan master craftsman (around 50 years old, authentic warm smile, wearing modern craftsman "
        "work trousers and a high-quality carpenter work vest). "
        "They are collaboratively and joyfully handing over and looking at a sleek, glowing glass tablet displaying a finished, "
        "cutting-edge responsive website designed for his trade business, featuring clean typography and modern layout. "
        "The interaction is respectful, celebratory, and authentic. "
        "Setting: An upscale modern hybrid workshop and loft studio with warm timber beams, subtle architectural lighting, "
        "and large warehouse windows with soft natural sunlight streaming through. "
        "Composition & framing: The left third of the frame has smooth, clean, uncluttered negative copy space with soft bokeh, "
        "specifically composed to place high-contrast white landing page text and CTA buttons. "
        "Shot on 50mm f/1.4 lens, natural skin tones, fine fabric textures, authentic warm lighting, 8k resolution, "
        "hyper-realistic commercial photography, premium agency portfolio style."
    )

    print("Generating image with gemini-nano-banana-2.1...")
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
        print("No inline image returned in response.")
        sys.exit(1)

if __name__ == "__main__":
    generate_hero_image()
