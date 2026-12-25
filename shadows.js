import {ShaderChunk} from 'three'

// Three's default filter reads the shadow map 17 times for every pixel of the
// ground, in both eyes. Four reads, weighted by position inside the texel, give
// an edge of the same softness. Surfaces turned from the Sun need none at all.
const chunk='shadowmap_pars_fragment',lights='lights_fragment_begin'
const from='#if defined( SHADOWMAP_TYPE_PCF )',to='#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'
const code=ShaderChunk[chunk],a=code.indexOf(from),b=code.indexOf(to)
if(a>=0&&b>a)ShaderChunk[chunk]=code.slice(0,a+from.length)+`
			vec2 texel = 1.0 / shadowMapSize, place = shadowCoord.xy * shadowMapSize - 0.5;
			vec2 part = fract( place ), corner = ( floor( place ) + 0.5 ) * texel;
			vec4 lit = vec4(
				texture2DCompare( shadowMap, corner, shadowCoord.z ),
				texture2DCompare( shadowMap, corner + vec2( texel.x, 0.0 ), shadowCoord.z ),
				texture2DCompare( shadowMap, corner + vec2( 0.0, texel.y ), shadowCoord.z ),
				texture2DCompare( shadowMap, corner + texel, shadowCoord.z ) );
			vec2 across = mix( lit.xz, lit.yw, part.x );
			shadow = mix( across.x, across.y, part.y );
		`+code.slice(b)
ShaderChunk[lights]=ShaderChunk[lights].replaceAll('directLight.visible && receiveShadow','directLight.visible && receiveShadow && dot( geometryNormal, directLight.direction ) > 0.0')
