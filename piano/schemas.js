const EMBEDDED_SCHEMA={
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Piano Roll File 1.0.0",
  "description": "Local project format. Schema validation must be followed by semantic validation and score review.",
  "type": "object",
  "additionalProperties": false,
  "properties": {
    "format": {
      "const": "pianoroll"
    },
    "version": {
      "const": "1.0.0"
    },
    "title": {
      "type": "string",
      "minLength": 1,
      "maxLength": 200
    },
    "ticksPerQuarter": {
      "const": 960
    },
    "pitchConvention": {
      "const": "MIDI_C4_60_A0_21_C8_108"
    },
    "source": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "label": {
          "type": "string",
          "minLength": 1,
          "maxLength": 300
        },
        "pageCount": {
          "type": "integer",
          "minimum": 1,
          "maximum": 10000
        },
        "scope": {
          "enum": [
            "complete",
            "excerpt"
          ]
        },
        "description": {
          "type": "string",
          "minLength": 1,
          "maxLength": 2000
        }
      },
      "required": [
        "label",
        "pageCount",
        "scope",
        "description"
      ]
    },
    "coverage": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "pitchRhythm": {
          "enum": [
            "complete",
            "partial"
          ]
        },
        "pedal": {
          "enum": [
            "transcribed",
            "notMarked",
            "notAssessed"
          ]
        }
      },
      "required": [
        "pitchRhythm",
        "pedal"
      ]
    },
    "review": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "state": {
          "enum": [
            "draft",
            "ready"
          ]
        },
        "scoreCheck": {
          "enum": [
            "unreviewed",
            "aiChecked",
            "humanChecked",
            "authorChecked"
          ]
        },
        "summary": {
          "type": "string",
          "minLength": 1,
          "maxLength": 2000
        }
      },
      "required": [
        "state",
        "scoreCheck",
        "summary"
      ]
    },
    "totalTicks": {
      "type": "integer",
      "minimum": 1,
      "maximum": 2147483647
    },
    "sourceMeasures": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/sourceMeasure"
      },
      "minItems": 1
    },
    "voices": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
          },
          "label": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          }
        },
        "required": [
          "id",
          "label"
        ]
      },
      "minItems": 1
    },
    "measures": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/measure"
      },
      "minItems": 1
    },
    "notes": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/note"
      },
      "minItems": 0
    },
    "pedal": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/pedal"
      },
      "minItems": 0
    },
    "issues": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/issue"
      },
      "minItems": 0
    }
  },
  "required": [
    "format",
    "version",
    "title",
    "ticksPerQuarter",
    "pitchConvention",
    "source",
    "coverage",
    "review",
    "totalTicks",
    "sourceMeasures",
    "voices",
    "measures",
    "notes",
    "pedal",
    "issues"
  ],
  "$defs": {
    "sourceMeasure": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "page": {
          "type": "integer",
          "minimum": 1,
          "maximum": 10000
        },
        "label": {
          "type": "string",
          "minLength": 1,
          "maxLength": 100
        },
        "locator": {
          "type": "string",
          "minLength": 1,
          "maxLength": 300
        }
      },
      "required": [
        "id",
        "page",
        "label",
        "locator"
      ]
    },
    "meter": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "numerator": {
          "type": "integer",
          "minimum": 1,
          "maximum": 32
        },
        "denominator": {
          "enum": [
            1,
            2,
            4,
            8,
            16,
            32,
            64
          ]
        }
      },
      "required": [
        "numerator",
        "denominator"
      ]
    },
    "measure": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "sourceMeasureId": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "occurrence": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        },
        "startTick": {
          "type": "integer",
          "minimum": 0,
          "maximum": 2147483647
        },
        "durationTick": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        },
        "timeSignature": {
          "$ref": "#/$defs/meter"
        },
        "kind": {
          "enum": [
            "full",
            "pickup",
            "finalPartial"
          ]
        }
      },
      "required": [
        "id",
        "sourceMeasureId",
        "occurrence",
        "startTick",
        "durationTick",
        "timeSignature",
        "kind"
      ]
    },
    "segment": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "measureId": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "offsetTick": {
          "type": "integer",
          "minimum": 0,
          "maximum": 2147483647
        },
        "durationTick": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        },
        "locator": {
          "type": "string",
          "minLength": 1,
          "maxLength": 300
        }
      },
      "required": [
        "measureId",
        "offsetTick",
        "durationTick",
        "locator"
      ]
    },
    "sourceRef": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "sourceMeasureId": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "locator": {
          "type": "string",
          "minLength": 1,
          "maxLength": 300
        }
      },
      "required": [
        "sourceMeasureId",
        "locator"
      ]
    },
    "note": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "pitch": {
          "type": "integer",
          "minimum": 21,
          "maximum": 108
        },
        "startTick": {
          "type": "integer",
          "minimum": 0,
          "maximum": 2147483647
        },
        "durationTick": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        },
        "hand": {
          "enum": [
            "left",
            "right",
            "unknown"
          ]
        },
        "voiceId": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "reviewStatus": {
          "enum": [
            "unreviewed",
            "aiChecked",
            "humanChecked",
            "authorChecked"
          ]
        },
        "sourceSegments": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/segment"
          },
          "minItems": 1
        }
      },
      "required": [
        "id",
        "pitch",
        "startTick",
        "durationTick",
        "hand",
        "voiceId",
        "reviewStatus",
        "sourceSegments"
      ]
    },
    "pedal": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "startTick": {
          "type": "integer",
          "minimum": 0,
          "maximum": 2147483647
        },
        "durationTick": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        },
        "reviewStatus": {
          "enum": [
            "unreviewed",
            "aiChecked",
            "humanChecked",
            "authorChecked"
          ]
        },
        "sourceRefs": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/sourceRef"
          },
          "minItems": 1
        }
      },
      "required": [
        "id",
        "startTick",
        "durationTick",
        "reviewStatus",
        "sourceRefs"
      ]
    },
    "issue": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "severity": {
          "enum": [
            "blocking",
            "warning"
          ]
        },
        "code": {
          "enum": [
            "unreadable",
            "unsupported",
            "incompleteSource",
            "handUncertain",
            "pedalNotAssessed",
            "other"
          ]
        },
        "message": {
          "type": "string",
          "minLength": 1,
          "maxLength": 2000
        },
        "sourceRefs": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/sourceRef"
          },
          "minItems": 0
        },
        "noteIds": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
          },
          "minItems": 0
        }
      },
      "required": [
        "id",
        "severity",
        "code",
        "message",
        "sourceRefs",
        "noteIds"
      ]
    }
  }
}
;
const EMBEDDED_SCHEMA11={
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Piano Roll File 1.1.0",
  "description": "Local project format. Schema validation must be followed by semantic validation and score review.",
  "type": "object",
  "additionalProperties": false,
  "properties": {
    "format": {
      "const": "pianoroll"
    },
    "version": {
      "const": "1.1.0"
    },
    "title": {
      "type": "string",
      "minLength": 1,
      "maxLength": 200
    },
    "ticksPerQuarter": {
      "const": 960
    },
    "pitchConvention": {
      "const": "MIDI_C4_60_A0_21_C8_108"
    },
    "source": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "label": {
          "type": "string",
          "minLength": 1,
          "maxLength": 300
        },
        "pageCount": {
          "type": "integer",
          "minimum": 1,
          "maximum": 10000
        },
        "scope": {
          "enum": [
            "complete",
            "excerpt"
          ]
        },
        "description": {
          "type": "string",
          "minLength": 1,
          "maxLength": 2000
        }
      },
      "required": [
        "label",
        "pageCount",
        "scope",
        "description"
      ]
    },
    "coverage": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "pitchRhythm": {
          "enum": [
            "complete",
            "partial"
          ]
        },
        "pedal": {
          "enum": [
            "transcribed",
            "notMarked",
            "notAssessed"
          ]
        }
      },
      "required": [
        "pitchRhythm",
        "pedal"
      ]
    },
    "review": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "state": {
          "enum": [
            "draft",
            "ready"
          ]
        },
        "scoreCheck": {
          "enum": [
            "unreviewed",
            "aiChecked",
            "humanChecked",
            "authorChecked"
          ]
        },
        "summary": {
          "type": "string",
          "minLength": 1,
          "maxLength": 2000
        }
      },
      "required": [
        "state",
        "scoreCheck",
        "summary"
      ]
    },
    "totalTicks": {
      "type": "integer",
      "minimum": 1,
      "maximum": 2147483647
    },
    "sourceMeasures": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/sourceMeasure"
      },
      "minItems": 1
    },
    "voices": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
          },
          "label": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          }
        },
        "required": [
          "id",
          "label"
        ]
      },
      "minItems": 1
    },
    "measures": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/measure"
      },
      "minItems": 1
    },
    "notes": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/note"
      },
      "minItems": 0
    },
    "pedal": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/pedal"
      },
      "minItems": 0
    },
    "issues": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/issue"
      },
      "minItems": 0
    }
  },
  "required": [
    "format",
    "version",
    "title",
    "ticksPerQuarter",
    "pitchConvention",
    "source",
    "coverage",
    "review",
    "totalTicks",
    "sourceMeasures",
    "voices",
    "measures",
    "notes",
    "pedal",
    "issues"
  ],
  "$defs": {
    "sourceMeasure": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "page": {
          "type": "integer",
          "minimum": 1,
          "maximum": 10000
        },
        "label": {
          "type": "string",
          "minLength": 1,
          "maxLength": 100
        },
        "locator": {
          "type": "string",
          "minLength": 1,
          "maxLength": 300
        }
      },
      "required": [
        "id",
        "page",
        "label",
        "locator"
      ]
    },
    "meter": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "numerator": {
          "type": "integer",
          "minimum": 1,
          "maximum": 32
        },
        "denominator": {
          "enum": [
            1,
            2,
            4,
            8,
            16,
            32,
            64
          ]
        }
      },
      "required": [
        "numerator",
        "denominator"
      ]
    },
    "measure": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "sourceMeasureId": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "occurrence": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        },
        "startTick": {
          "type": "integer",
          "minimum": 0,
          "maximum": 2147483647
        },
        "durationTick": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        },
        "timeSignature": {
          "$ref": "#/$defs/meter"
        },
        "kind": {
          "enum": [
            "full",
            "pickup",
            "finalPartial",
            "partial"
          ]
        }
      },
      "required": [
        "id",
        "sourceMeasureId",
        "occurrence",
        "startTick",
        "durationTick",
        "timeSignature",
        "kind"
      ]
    },
    "segment": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "measureId": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "offsetTick": {
          "type": "integer",
          "minimum": 0,
          "maximum": 2147483647
        },
        "durationTick": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        },
        "locator": {
          "type": "string",
          "minLength": 1,
          "maxLength": 300
        }
      },
      "required": [
        "measureId",
        "offsetTick",
        "durationTick",
        "locator"
      ]
    },
    "sourceRef": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "sourceMeasureId": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "locator": {
          "type": "string",
          "minLength": 1,
          "maxLength": 300
        }
      },
      "required": [
        "sourceMeasureId",
        "locator"
      ]
    },
    "note": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "pitch": {
          "type": "integer",
          "minimum": 21,
          "maximum": 108
        },
        "startTick": {
          "type": "integer",
          "minimum": 0,
          "maximum": 2147483647
        },
        "durationTick": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        },
        "hand": {
          "enum": [
            "left",
            "right",
            "unknown"
          ]
        },
        "voiceId": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "reviewStatus": {
          "enum": [
            "unreviewed",
            "aiChecked",
            "humanChecked",
            "authorChecked"
          ]
        },
        "sourceSegments": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/segment"
          },
          "minItems": 1
        }
      },
      "required": [
        "id",
        "pitch",
        "startTick",
        "durationTick",
        "hand",
        "voiceId",
        "reviewStatus",
        "sourceSegments"
      ]
    },
    "pedal": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "startTick": {
          "type": "integer",
          "minimum": 0,
          "maximum": 2147483647
        },
        "durationTick": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        },
        "reviewStatus": {
          "enum": [
            "unreviewed",
            "aiChecked",
            "humanChecked",
            "authorChecked"
          ]
        },
        "sourceRefs": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/sourceRef"
          },
          "minItems": 1
        }
      },
      "required": [
        "id",
        "startTick",
        "durationTick",
        "reviewStatus",
        "sourceRefs"
      ]
    },
    "issue": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "severity": {
          "enum": [
            "blocking",
            "warning"
          ]
        },
        "code": {
          "enum": [
            "unreadable",
            "unsupported",
            "incompleteSource",
            "handUncertain",
            "pedalNotAssessed",
            "other"
          ]
        },
        "message": {
          "type": "string",
          "minLength": 1,
          "maxLength": 2000
        },
        "sourceRefs": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/sourceRef"
          },
          "minItems": 0
        },
        "noteIds": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
          },
          "minItems": 0
        }
      },
      "required": [
        "id",
        "severity",
        "code",
        "message",
        "sourceRefs",
        "noteIds"
      ]
    }
  }
}
;
const EMBEDDED_SCHEMA12={
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Piano Roll File 1.2.0",
  "description": "Local project format with optional evidence-backed music metadata. Schema validation must be followed by semantic validation and score review.",
  "type": "object",
  "additionalProperties": false,
  "properties": {
    "format": {
      "const": "pianoroll"
    },
    "version": {
      "const": "1.2.0"
    },
    "title": {
      "type": "string",
      "minLength": 1,
      "maxLength": 200
    },
    "ticksPerQuarter": {
      "const": 960
    },
    "pitchConvention": {
      "const": "MIDI_C4_60_A0_21_C8_108"
    },
    "source": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "label": {
          "type": "string",
          "minLength": 1,
          "maxLength": 300
        },
        "pageCount": {
          "type": "integer",
          "minimum": 1,
          "maximum": 10000
        },
        "scope": {
          "enum": [
            "complete",
            "excerpt"
          ]
        },
        "description": {
          "type": "string",
          "minLength": 1,
          "maxLength": 2000
        }
      },
      "required": [
        "label",
        "pageCount",
        "scope",
        "description"
      ]
    },
    "coverage": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "pitchRhythm": {
          "enum": [
            "complete",
            "partial"
          ]
        },
        "pedal": {
          "enum": [
            "transcribed",
            "notMarked",
            "notAssessed"
          ]
        }
      },
      "required": [
        "pitchRhythm",
        "pedal"
      ]
    },
    "review": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "state": {
          "enum": [
            "draft",
            "ready"
          ]
        },
        "scoreCheck": {
          "enum": [
            "unreviewed",
            "aiChecked",
            "humanChecked",
            "authorChecked"
          ]
        },
        "summary": {
          "type": "string",
          "minLength": 1,
          "maxLength": 2000
        }
      },
      "required": [
        "state",
        "scoreCheck",
        "summary"
      ]
    },
    "totalTicks": {
      "type": "integer",
      "minimum": 1,
      "maximum": 2147483647
    },
    "sourceMeasures": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/sourceMeasure"
      },
      "minItems": 1
    },
    "voices": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
          },
          "label": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          }
        },
        "required": [
          "id",
          "label"
        ]
      },
      "minItems": 1
    },
    "measures": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/measure"
      },
      "minItems": 1
    },
    "notes": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/note"
      },
      "minItems": 0
    },
    "pedal": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/pedal"
      },
      "minItems": 0
    },
    "issues": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/issue"
      },
      "minItems": 0
    },
    "music": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "composer": {
          "type": "string",
          "minLength": 1,
          "maxLength": 300
        },
        "tempoMap": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/tempoEntry"
          },
          "minItems": 0
        },
        "keyMap": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/keyEntry"
          },
          "minItems": 0
        }
      },
      "required": []
    }
  },
  "required": [
    "format",
    "version",
    "title",
    "ticksPerQuarter",
    "pitchConvention",
    "source",
    "coverage",
    "review",
    "totalTicks",
    "sourceMeasures",
    "voices",
    "measures",
    "notes",
    "pedal",
    "issues"
  ],
  "$defs": {
    "sourceMeasure": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "page": {
          "type": "integer",
          "minimum": 1,
          "maximum": 10000
        },
        "label": {
          "type": "string",
          "minLength": 1,
          "maxLength": 100
        },
        "locator": {
          "type": "string",
          "minLength": 1,
          "maxLength": 300
        }
      },
      "required": [
        "id",
        "page",
        "label",
        "locator"
      ]
    },
    "meter": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "numerator": {
          "type": "integer",
          "minimum": 1,
          "maximum": 32
        },
        "denominator": {
          "enum": [
            1,
            2,
            4,
            8,
            16,
            32,
            64
          ]
        }
      },
      "required": [
        "numerator",
        "denominator"
      ]
    },
    "measure": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "sourceMeasureId": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "occurrence": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        },
        "startTick": {
          "type": "integer",
          "minimum": 0,
          "maximum": 2147483647
        },
        "durationTick": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        },
        "timeSignature": {
          "$ref": "#/$defs/meter"
        },
        "kind": {
          "enum": [
            "full",
            "pickup",
            "finalPartial",
            "partial"
          ]
        }
      },
      "required": [
        "id",
        "sourceMeasureId",
        "occurrence",
        "startTick",
        "durationTick",
        "timeSignature",
        "kind"
      ]
    },
    "segment": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "measureId": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "offsetTick": {
          "type": "integer",
          "minimum": 0,
          "maximum": 2147483647
        },
        "durationTick": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        },
        "locator": {
          "type": "string",
          "minLength": 1,
          "maxLength": 300
        }
      },
      "required": [
        "measureId",
        "offsetTick",
        "durationTick",
        "locator"
      ]
    },
    "sourceRef": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "sourceMeasureId": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "locator": {
          "type": "string",
          "minLength": 1,
          "maxLength": 300
        }
      },
      "required": [
        "sourceMeasureId",
        "locator"
      ]
    },
    "note": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "pitch": {
          "type": "integer",
          "minimum": 21,
          "maximum": 108
        },
        "startTick": {
          "type": "integer",
          "minimum": 0,
          "maximum": 2147483647
        },
        "durationTick": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        },
        "hand": {
          "enum": [
            "left",
            "right",
            "unknown"
          ]
        },
        "voiceId": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "reviewStatus": {
          "enum": [
            "unreviewed",
            "aiChecked",
            "humanChecked",
            "authorChecked"
          ]
        },
        "sourceSegments": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/segment"
          },
          "minItems": 1
        }
      },
      "required": [
        "id",
        "pitch",
        "startTick",
        "durationTick",
        "hand",
        "voiceId",
        "reviewStatus",
        "sourceSegments"
      ]
    },
    "pedal": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "startTick": {
          "type": "integer",
          "minimum": 0,
          "maximum": 2147483647
        },
        "durationTick": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        },
        "reviewStatus": {
          "enum": [
            "unreviewed",
            "aiChecked",
            "humanChecked",
            "authorChecked"
          ]
        },
        "sourceRefs": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/sourceRef"
          },
          "minItems": 1
        }
      },
      "required": [
        "id",
        "startTick",
        "durationTick",
        "reviewStatus",
        "sourceRefs"
      ]
    },
    "issue": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "severity": {
          "enum": [
            "blocking",
            "warning"
          ]
        },
        "code": {
          "enum": [
            "unreadable",
            "unsupported",
            "incompleteSource",
            "handUncertain",
            "pedalNotAssessed",
            "other"
          ]
        },
        "message": {
          "type": "string",
          "minLength": 1,
          "maxLength": 2000
        },
        "sourceRefs": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/sourceRef"
          },
          "minItems": 0
        },
        "noteIds": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
          },
          "minItems": 0
        }
      },
      "required": [
        "id",
        "severity",
        "code",
        "message",
        "sourceRefs",
        "noteIds"
      ]
    },
    "musicEvidence": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "kind": {
          "enum": [
            "musicxml-sound",
            "musicxml-metronome",
            "score-marking",
            "user-specified"
          ]
        },
        "sourceMeasureId": {
          "type": "string",
          "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,63}$"
        },
        "offsetTick": {
          "type": "integer",
          "minimum": 0,
          "maximum": 2147483647
        },
        "description": {
          "type": "string",
          "minLength": 1,
          "maxLength": 2000
        }
      },
      "required": [
        "kind",
        "sourceMeasureId",
        "offsetTick",
        "description"
      ]
    },
    "rationalBPM": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "numerator": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        },
        "denominator": {
          "type": "integer",
          "minimum": 1,
          "maximum": 2147483647
        }
      },
      "required": [
        "numerator",
        "denominator"
      ]
    },
    "tempoEntry": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "startTick": {
          "type": "integer",
          "minimum": 0,
          "maximum": 2147483647
        },
        "beatsPerMinute": {
          "$ref": "#/$defs/rationalBPM"
        },
        "beatUnit": {
          "enum": [
            1,
            2,
            4,
            8,
            16,
            32,
            64
          ]
        },
        "beatDots": {
          "enum": [
            0,
            1,
            2
          ]
        },
        "evidence": {
          "$ref": "#/$defs/musicEvidence"
        }
      },
      "required": [
        "startTick",
        "beatsPerMinute",
        "beatUnit",
        "beatDots",
        "evidence"
      ]
    },
    "keyEntry": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "startTick": {
          "type": "integer",
          "minimum": 0,
          "maximum": 2147483647
        },
        "fifths": {
          "type": "integer",
          "minimum": -7,
          "maximum": 7
        },
        "mode": {
          "enum": [
            "major",
            "minor",
            "unknown"
          ]
        },
        "evidence": {
          "$ref": "#/$defs/musicEvidence"
        }
      },
      "required": [
        "startTick",
        "fifths",
        "mode",
        "evidence"
      ]
    }
  }
}
;
const EMBEDDED_EXAMPLE="{\n  \"format\": \"pianoroll\",\n  \"version\": \"1.0.0\",\n  \"title\": \"三小节检验曲\",\n  \"ticksPerQuarter\": 960,\n  \"pitchConvention\": \"MIDI_C4_60_A0_21_C8_108\",\n  \"source\": {\n    \"label\": \"example-source.txt 自作文字谱\",\n    \"pageCount\": 1,\n    \"scope\": \"complete\",\n    \"description\": \"三小节 C 大调 4/4 文字谱，左右手明确，无反复。页码1是文字谱的逻辑页。不是外部乐谱识别结果。\"\n  },\n  \"coverage\": {\n    \"pitchRhythm\": \"complete\",\n    \"pedal\": \"transcribed\"\n  },\n  \"review\": {\n    \"state\": \"ready\",\n    \"scoreCheck\": \"authorChecked\",\n    \"summary\": \"根据随包自作文字谱逐项核对；检验格式和边界规则，不代表任何AI对真实乐谱的识别准确率。\"\n  },\n  \"totalTicks\": 11520,\n  \"sourceMeasures\": [\n    {\n      \"id\": \"s1\",\n      \"page\": 1,\n      \"label\": \"1\",\n      \"locator\": \"自作文字谱第1小节\"\n    },\n    {\n      \"id\": \"s2\",\n      \"page\": 1,\n      \"label\": \"2\",\n      \"locator\": \"自作文字谱第2小节\"\n    },\n    {\n      \"id\": \"s3\",\n      \"page\": 1,\n      \"label\": \"3\",\n      \"locator\": \"自作文字谱第3小节\"\n    }\n  ],\n  \"voices\": [\n    {\n      \"id\": \"RH1\",\n      \"label\": \"右手和弦及旋律声部\"\n    },\n    {\n      \"id\": \"LH1\",\n      \"label\": \"左手低音声部\"\n    }\n  ],\n  \"measures\": [\n    {\n      \"id\": \"m1\",\n      \"sourceMeasureId\": \"s1\",\n      \"occurrence\": 1,\n      \"startTick\": 0,\n      \"durationTick\": 3840,\n      \"timeSignature\": {\n        \"numerator\": 4,\n        \"denominator\": 4\n      },\n      \"kind\": \"full\"\n    },\n    {\n      \"id\": \"m2\",\n      \"sourceMeasureId\": \"s2\",\n      \"occurrence\": 1,\n      \"startTick\": 3840,\n      \"durationTick\": 3840,\n      \"timeSignature\": {\n        \"numerator\": 4,\n        \"denominator\": 4\n      },\n      \"kind\": \"full\"\n    },\n    {\n      \"id\": \"m3\",\n      \"sourceMeasureId\": \"s3\",\n      \"occurrence\": 1,\n      \"startTick\": 7680,\n      \"durationTick\": 3840,\n      \"timeSignature\": {\n        \"numerator\": 4,\n        \"denominator\": 4\n      },\n      \"kind\": \"full\"\n    }\n  ],\n  \"notes\": [\n    {\n      \"id\": \"n01\",\n      \"pitch\": 48,\n      \"startTick\": 0,\n      \"durationTick\": 1920,\n      \"hand\": \"left\",\n      \"voiceId\": \"LH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m1\",\n          \"offsetTick\": 0,\n          \"durationTick\": 1920,\n          \"locator\": \"LH1 起点 0 ticks 音高 48\"\n        }\n      ]\n    },\n    {\n      \"id\": \"n02\",\n      \"pitch\": 60,\n      \"startTick\": 0,\n      \"durationTick\": 960,\n      \"hand\": \"right\",\n      \"voiceId\": \"RH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m1\",\n          \"offsetTick\": 0,\n          \"durationTick\": 960,\n          \"locator\": \"RH1 起点 0 ticks 音高 60\"\n        }\n      ]\n    },\n    {\n      \"id\": \"n03\",\n      \"pitch\": 64,\n      \"startTick\": 0,\n      \"durationTick\": 960,\n      \"hand\": \"right\",\n      \"voiceId\": \"RH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m1\",\n          \"offsetTick\": 0,\n          \"durationTick\": 960,\n          \"locator\": \"RH1 起点 0 ticks 音高 64\"\n        }\n      ]\n    },\n    {\n      \"id\": \"n04\",\n      \"pitch\": 67,\n      \"startTick\": 0,\n      \"durationTick\": 960,\n      \"hand\": \"right\",\n      \"voiceId\": \"RH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m1\",\n          \"offsetTick\": 0,\n          \"durationTick\": 960,\n          \"locator\": \"RH1 起点 0 ticks 音高 67\"\n        }\n      ]\n    },\n    {\n      \"id\": \"n05\",\n      \"pitch\": 60,\n      \"startTick\": 960,\n      \"durationTick\": 480,\n      \"hand\": \"right\",\n      \"voiceId\": \"RH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m1\",\n          \"offsetTick\": 960,\n          \"durationTick\": 480,\n          \"locator\": \"RH1 起点 960 ticks 音高 60\"\n        }\n      ]\n    },\n    {\n      \"id\": \"n06\",\n      \"pitch\": 60,\n      \"startTick\": 1440,\n      \"durationTick\": 480,\n      \"hand\": \"right\",\n      \"voiceId\": \"RH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m1\",\n          \"offsetTick\": 1440,\n          \"durationTick\": 480,\n          \"locator\": \"RH1 起点 1440 ticks 音高 60\"\n        }\n      ]\n    },\n    {\n      \"id\": \"n07\",\n      \"pitch\": 60,\n      \"startTick\": 2880,\n      \"durationTick\": 1920,\n      \"hand\": \"right\",\n      \"voiceId\": \"RH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m1\",\n          \"offsetTick\": 2880,\n          \"durationTick\": 960,\n          \"locator\": \"右手第4拍 C4 四分音符 延音线起点\"\n        },\n        {\n          \"measureId\": \"m2\",\n          \"offsetTick\": 0,\n          \"durationTick\": 960,\n          \"locator\": \"右手第1拍 C4 四分音符 延音线终点\"\n        }\n      ]\n    },\n    {\n      \"id\": \"n08\",\n      \"pitch\": 43,\n      \"startTick\": 3840,\n      \"durationTick\": 3840,\n      \"hand\": \"left\",\n      \"voiceId\": \"LH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m2\",\n          \"offsetTick\": 0,\n          \"durationTick\": 3840,\n          \"locator\": \"LH1 起点 0 ticks 音高 43\"\n        }\n      ]\n    },\n    {\n      \"id\": \"n09\",\n      \"pitch\": 62,\n      \"startTick\": 4800,\n      \"durationTick\": 320,\n      \"hand\": \"right\",\n      \"voiceId\": \"RH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m2\",\n          \"offsetTick\": 960,\n          \"durationTick\": 320,\n          \"locator\": \"RH1 起点 960 ticks 音高 62\"\n        }\n      ]\n    },\n    {\n      \"id\": \"n10\",\n      \"pitch\": 64,\n      \"startTick\": 5120,\n      \"durationTick\": 320,\n      \"hand\": \"right\",\n      \"voiceId\": \"RH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m2\",\n          \"offsetTick\": 1280,\n          \"durationTick\": 320,\n          \"locator\": \"RH1 起点 1280 ticks 音高 64\"\n        }\n      ]\n    },\n    {\n      \"id\": \"n11\",\n      \"pitch\": 65,\n      \"startTick\": 5440,\n      \"durationTick\": 320,\n      \"hand\": \"right\",\n      \"voiceId\": \"RH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m2\",\n          \"offsetTick\": 1600,\n          \"durationTick\": 320,\n          \"locator\": \"RH1 起点 1600 ticks 音高 65\"\n        }\n      ]\n    },\n    {\n      \"id\": \"n12\",\n      \"pitch\": 67,\n      \"startTick\": 5760,\n      \"durationTick\": 1920,\n      \"hand\": \"right\",\n      \"voiceId\": \"RH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m2\",\n          \"offsetTick\": 1920,\n          \"durationTick\": 1920,\n          \"locator\": \"RH1 起点 1920 ticks 音高 67\"\n        }\n      ]\n    },\n    {\n      \"id\": \"n13\",\n      \"pitch\": 48,\n      \"startTick\": 7680,\n      \"durationTick\": 3840,\n      \"hand\": \"left\",\n      \"voiceId\": \"LH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m3\",\n          \"offsetTick\": 0,\n          \"durationTick\": 3840,\n          \"locator\": \"LH1 起点 0 ticks 音高 48\"\n        }\n      ]\n    },\n    {\n      \"id\": \"n14\",\n      \"pitch\": 60,\n      \"startTick\": 7680,\n      \"durationTick\": 1920,\n      \"hand\": \"right\",\n      \"voiceId\": \"RH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m3\",\n          \"offsetTick\": 0,\n          \"durationTick\": 1920,\n          \"locator\": \"RH1 起点 0 ticks 音高 60\"\n        }\n      ]\n    },\n    {\n      \"id\": \"n15\",\n      \"pitch\": 64,\n      \"startTick\": 7680,\n      \"durationTick\": 1920,\n      \"hand\": \"right\",\n      \"voiceId\": \"RH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m3\",\n          \"offsetTick\": 0,\n          \"durationTick\": 1920,\n          \"locator\": \"RH1 起点 0 ticks 音高 64\"\n        }\n      ]\n    },\n    {\n      \"id\": \"n16\",\n      \"pitch\": 67,\n      \"startTick\": 7680,\n      \"durationTick\": 1920,\n      \"hand\": \"right\",\n      \"voiceId\": \"RH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m3\",\n          \"offsetTick\": 0,\n          \"durationTick\": 1920,\n          \"locator\": \"RH1 起点 0 ticks 音高 67\"\n        }\n      ]\n    },\n    {\n      \"id\": \"n17\",\n      \"pitch\": 60,\n      \"startTick\": 10560,\n      \"durationTick\": 960,\n      \"hand\": \"right\",\n      \"voiceId\": \"RH1\",\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceSegments\": [\n        {\n          \"measureId\": \"m3\",\n          \"offsetTick\": 2880,\n          \"durationTick\": 960,\n          \"locator\": \"RH1 起点 2880 ticks 音高 60\"\n        }\n      ]\n    }\n  ],\n  \"pedal\": [\n    {\n      \"id\": \"p1\",\n      \"startTick\": 0,\n      \"durationTick\": 1920,\n      \"reviewStatus\": \"authorChecked\",\n      \"sourceRefs\": [\n        {\n          \"sourceMeasureId\": \"s1\",\n          \"locator\": \"第1拍踩下，第3拍放开\"\n        }\n      ]\n    }\n  ],\n  \"issues\": []\n}\n";

export {EMBEDDED_SCHEMA,EMBEDDED_SCHEMA11,EMBEDDED_SCHEMA12,EMBEDDED_EXAMPLE};
