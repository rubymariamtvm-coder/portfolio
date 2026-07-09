import os
import zipfile
import xml.etree.ElementTree as ET

path = 'D:/RUBY/Resume.docx'
print('exists', os.path.exists(path))

with zipfile.ZipFile(path) as z:
    data = z.read('word/document.xml')

root = ET.fromstring(data)
ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}

paragraphs = []
for paragraph in root.findall('.//w:p', ns):
    para_text = ''.join(t.text or '' for t in paragraph.findall('.//w:t', ns))
    if para_text.strip():
        paragraphs.append(para_text.strip())

text = '\n'.join(paragraphs)
print(text)
