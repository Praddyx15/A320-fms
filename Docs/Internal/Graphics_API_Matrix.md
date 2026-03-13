# Graphics API Comparison Matrix
**Date:** 09/02/2026
**Author:** Pradum Behl

| Feature | OpenGL (Legacy) | Vulkan (Modern) | Qt Quick (Target) |
| :--- | :--- | :--- | :--- |
| **Performance** | Moderate overhead, good for simple scenes. | Low overhead, high explicit control. | Highly optimized 2D/3D graph. |
| **Cross-Platform** | Excellent support, depreciated on macOS. | Good support, complex setup. | Native support via RHI (QRhi). |
| **Driver Overhead** | High (state machine based). | Low (command buffer based). | Abstracted (Metal/Vulkan/D3D). |
| **FMS Suitability** | Adequate but aging. | Overkill for simple gauges. | **Ideal** (Declarative UI + 3D). |
| **Integration** | Requires custom context management. | Complex synchronization. | Native QML integration. |

## Conclusion
Qt Quick (via QRhi) is the selected path for the FMS Trainer. It abstracts the underlying API (Vulkan/Metal/D3D12) while providing the performance needed for the PFD/ND updates without the boilerplate of raw Vulkan.
