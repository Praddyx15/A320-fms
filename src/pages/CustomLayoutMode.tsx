import React, { useState } from 'react';
import { StandardHeader } from '@/components/layout/StandardHeader';
import { useFMSStore, CustomLayout } from '@/state/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Download, Upload, Save, Trash2, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function CustomLayoutMode() {
  const { layoutState, saveCustomLayout, deleteCustomLayout } = useFMSStore();
  const { toast } = useToast();
  const [layoutName, setLayoutName] = useState('');
  const [components, setComponents] = useState<CustomLayout['components']>([]);

  const handleSaveLayout = () => {
    if (!layoutName.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter a layout name',
        variant: 'destructive',
      });
      return;
    }

    const newLayout: CustomLayout = {
      id: `custom_${Date.now()}`,
      name: layoutName,
      components: components,
    };

    saveCustomLayout(newLayout);
    toast({
      title: 'Layout Saved',
      description: `"${layoutName}" has been saved successfully`,
    });
    setLayoutName('');
  };

  const handleExport = (layout: CustomLayout) => {
    const dataStr = JSON.stringify(layout, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `${layout.name}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string) as CustomLayout;
        saveCustomLayout(imported);
        toast({
          title: 'Layout Imported',
          description: `"${imported.name}" has been imported successfully`,
        });
      } catch (error) {
        toast({
          title: 'Import Failed',
          description: 'Invalid layout file',
          variant: 'destructive',
        });
      }
    };
    reader.readAsText(file);
  };

  const handleDelete = (id: string) => {
    deleteCustomLayout(id);
    toast({
      title: 'Layout Deleted',
      description: 'Layout has been removed',
    });
  };

  const addComponent = () => {
    setComponents([
      ...components,
      {
        id: `comp_${Date.now()}`,
        x: Math.random() * 50,
        y: Math.random() * 50,
        width: 20,
        height: 20,
      },
    ]);
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-cockpit-background flex flex-col">
      {/* Header */}
      <StandardHeader
        title="CUSTOM LAYOUT BUILDER"
        subtitle="A320neo CFM LEAP-1A"
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Canvas Area - Left 70% */}
        <div className="w-[70%] border-r border-cockpit-bezel p-4 overflow-hidden">
          <div
            className="h-full bg-cockpit-bezel/20 rounded-lg border-2 border-dashed border-cockpit-bezel relative"
            style={{
              backgroundImage: 'radial-gradient(circle, hsl(var(--cockpit-bezel)) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center text-display-white/30 font-fms-display text-sm">
              DRAG & DROP CANVAS (Grid Snap Enabled)
            </div>

            {/* Draggable Components */}
            {components.map((comp) => (
              <div
                key={comp.id}
                className="absolute bg-cockpit-panel border-2 border-display-cyan rounded cursor-move hover:border-display-green transition-colors flex items-center justify-center text-display-white text-xs"
                style={{
                  left: `${comp.x}%`,
                  top: `${comp.y}%`,
                  width: `${comp.width}%`,
                  height: `${comp.height}%`,
                }}
                draggable
              >
                Component
              </div>
            ))}
          </div>
        </div>

        {/* Controls - Right 30% */}
        <div className="w-[30%] bg-cockpit-panel p-4 overflow-auto space-y-4">
          {/* New Layout */}
          <Card className="bg-cockpit-bezel border-cockpit-panel p-4 space-y-3">
            <h3 className="text-display-cyan font-fms-display text-xs">NEW LAYOUT</h3>
            <Input
              placeholder="Layout name..."
              value={layoutName}
              onChange={(e) => setLayoutName(e.target.value)}
              className="bg-cockpit-panel border-cockpit-bezel text-display-white"
            />
            <div className="flex gap-2">
              <Button
                onClick={addComponent}
                size="sm"
                className="flex-1 bg-display-cyan text-cockpit-background hover:bg-display-cyan/80"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add
              </Button>
              <Button
                onClick={handleSaveLayout}
                size="sm"
                className="flex-1 bg-display-green text-cockpit-background hover:bg-display-green/80"
              >
                <Save className="h-4 w-4 mr-1" />
                Save
              </Button>
            </div>
          </Card>

          {/* Saved Layouts */}
          <Card className="bg-cockpit-bezel border-cockpit-panel p-4 space-y-3">
            <h3 className="text-display-cyan font-fms-display text-xs">
              SAVED LAYOUTS ({layoutState.customLayouts.length}/3)
            </h3>
            <div className="space-y-2">
              {layoutState.customLayouts.map((layout) => (
                <div
                  key={layout.id}
                  className="bg-cockpit-panel rounded p-3 space-y-2"
                >
                  <div className="text-display-white font-fms-display text-xs">
                    {layout.name}
                  </div>
                  <div className="flex gap-1">
                    <Button
                      onClick={() => handleExport(layout)}
                      size="sm"
                      variant="outline"
                      className="flex-1 h-7 text-[10px] border-cockpit-bezel text-display-cyan"
                    >
                      <Download className="h-3 w-3 mr-1" />
                      Export
                    </Button>
                    <Button
                      onClick={() => handleDelete(layout.id)}
                      size="sm"
                      variant="outline"
                      className="flex-1 h-7 text-[10px] border-cockpit-bezel text-display-red"
                    >
                      <Trash2 className="h-3 w-3 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Import */}
          <Card className="bg-cockpit-bezel border-cockpit-panel p-4 space-y-3">
            <h3 className="text-display-cyan font-fms-display text-xs">IMPORT LAYOUT</h3>
            <label className="block">
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
              <Button
                size="sm"
                className="w-full bg-display-amber text-cockpit-background hover:bg-display-amber/80"
                onClick={() => document.querySelector('input[type="file"]')?.dispatchEvent(new MouseEvent('click'))}
              >
                <Upload className="h-4 w-4 mr-2" />
                Import from JSON
              </Button>
            </label>
          </Card>
        </div>
      </div>
    </div>
  );
}
