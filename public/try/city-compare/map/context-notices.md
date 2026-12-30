# Context silhouettes · source and notices

Made with Natural Earth. The map assets context-mainland.svg and context-alaska.svg are generalized geographic context, not legal boundary references. They contain modified, projected data, not a complete world basemap.

## Natural Earth

The [Natural Earth v5.1.1 data](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.1/geojson/ne_50m_admin_0_countries_lakes.geojson) are public domain under the [Natural Earth terms](https://www.naturalearthdata.com/about/terms-of-use/). The original 1:50m admin-0 countries without boundary lakes GeoJSON has SHA-256 `b4c14911c7eec4a5d920b90294de6c16fdb078425b2caa6974a38a0b261f9667`.

The [upstream license and contributor notices](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.1/LICENSE.md) are reproduced below with trailing whitespace removed. Original SHA-256: `2631b5b39b6d1acc56de75235109b5af2dbb4b0ac5a127b6f06185977247fd4b`.

```text
# Everything here is public domain.

[Full terms of service »](http://www.naturalearthdata.com/about/terms-of-use/)

All versions of Natural Earth raster + vector map data found on this website are in the public domain. You may use the maps in any manner, including modifying the content and design, electronic dissemination, and offset printing. The primary authors, _Tom Patterson_ and _Nathaniel Vaughn Kelso_, and all other contributors renounce all financial claim to the maps and invites you to use them for personal, educational, and commercial purposes.

# Credits

No permission is needed to use Natural Earth. Crediting the authors is unnecessary.

However, if you wish to cite the map data, simply use one of the following.

    Short text: Made with Natural Earth.

    Long text: Made with Natural Earth. Free vector and raster map data @ naturalearthdata.com.

Three logo options:

![Blue with white](http://www.naturalearthdata.com/wp-content/uploads/2009/08/NEV-Logo-color_sm.png)

[Download Large Transparent PNG](http://www.naturalearthdata.com/wp-content/uploads/2009/08/NEV-Logo-color.png)
[Download EPS](http://www.naturalearthdata.com/wp-content/uploads/2009/08/NEV%20Logo%20color.zip)

![Black with white](http://www.naturalearthdata.com/wp-content/uploads/2009/08/NEV-Logo-Black_sm.png)

[Download Large Transparent PNG](http://www.naturalearthdata.com/wp-content/uploads/2009/08/NEV-Logo-Black.png)
[Download EPS](http://www.naturalearthdata.com/wp-content/uploads/2009/08/NEV%20Logo%20Black.zip)


![White with transparent](http://www.naturalearthdata.com/wp-content/uploads/2009/08/NEV-Logo-White_sm.png)

[Download Large Transparent PNG](http://www.naturalearthdata.com/wp-content/uploads/2009/08/NEV-Logo-White.png)
[Download EPS](http://www.naturalearthdata.com/wp-content/uploads/2009/08/NEV%20Logo%20White.zip)

# Your due diligence

All users of Natural Earth are highly encouraged to read about data sources and manipulation in the [Data Creation](http://www.naturalearthdata.com/about/data-creation/) section.

The authors provide Natural Earth as a public service and are not responsible for any problems relating to accuracy, content, design, and how it is used. If you find an error or omission, please [report it](http://www.naturalearthdata.com/corrections/index.php?a=add) for future updates.

# Releases

The authors used data from The Washington Post, here is their release:

    Natural Earth is hereby granted a non-exclusive license to use the data being
    provided by The Washington Post for the sole purpose of creating a world base map.
    The Washington Post makes no claims as to the completeness, accuracy or content of
    the data, and makes no representation of any kind, including, but not limited to,
    any warranty as to the accuracy or fitness of the data for a particular use (nor
    shall the act of distribution constitute any such warranty). No responsibility is
    assumed by The Washington Post for any claims arising out of Natural Earth’s use
    of the data.

The author’s used river and lake data (for Europe only) from the European Commission, Joint Research Centre, Institute for Environment and Sustainability, here is their release:

    Natural Earth is hereby granted a non-exclusive license to use the data being
    provided by European Commission, Joint Research Centre, Institute for Environment
    and Sustainability (JRC IES) for the sole purpose of creating a world base map. The
    EC JRC IES makes no claims as to the completeness, accuracy or content of the data,
    and makes no representation of any kind, including, but not limited to, any warranty
    as to the accuracy or fitness of the data for a particular use (nor shall the act of
    distribution constitute any such warranty). No responsibility is assumed by EC JRC
    IES for any claims arising out of Natural Earth’s use of the data.

The author’s used road transportation data (for North America only) from XNR Productions, here is their release:

    Natural Earth is hereby granted a non-exclusive license to use the data being
    provided by XNR Productions for the sole purpose of creating a world base map.
    XNR makes no claims as to the completeness, accuracy or content of the data, and
    makes no representation of any kind, including, but not limited to, any warranty
    as to the accuracy or fitness of the data for a particular use (nor shall the act
    of distribution constitute any such warranty). No responsibility is assumed by XNR
    for any claims arising out of Natural Earth’s use of the data.

Happy mapping!

```

## D3 geographic projections

The offline generator uses d3-geo 3.1.1. Its [package license](https://raw.githubusercontent.com/d3/d3-geo/v3.1.1/LICENSE) has SHA-256 `3e3edc1224eec9c39cd26491a21304a62883c1e5b6a65c5283ccc7a6cc94baee`.

```text
Copyright 2010-2024 Mike Bostock

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.

This license applies to GeographicLib, versions 1.12 and later.

Copyright 2008-2012 Charles Karney

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```
